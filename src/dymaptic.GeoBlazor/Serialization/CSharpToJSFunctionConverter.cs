using System.Runtime.CompilerServices;


namespace dymaptic.GeoBlazor.Serialization;

/// <summary>
/// Converts C# expression trees to JavaScript function strings.
/// Designed for passing simple C# lambdas to JavaScript APIs
/// (e.g., ArcGIS JS SDK property callbacks via GeoBlazor).
/// </summary>
public static class CSharpToJSFunctionConverter
{
    /// <summary>
    /// Converts a lambda expression to a JavaScript arrow function string.
    /// Example: (x, y) =&gt; x * 2 + y
    /// </summary>
    public static string ToArrowFunction<TDelegate>(Expression<TDelegate> expression)
    {
        return ToArrowFunction((LambdaExpression)expression);
    }

    /// <summary>
    /// Converts a lambda expression to a JavaScript arrow function string.
    /// </summary>
    public static string ToArrowFunction(LambdaExpression expression)
    {
        ArgumentNullException.ThrowIfNull(expression);

        var sb = new StringBuilder();
        EmitLambda(sb, expression);
        return sb.ToString();
    }

    /// <summary>
    /// Converts a lambda expression to a JavaScript function body string
    /// suitable for use with <c>new Function(param1, param2, body)</c>.
    /// The body includes a <c>return</c> statement.
    /// Example: "return x * 2 + y;"
    /// </summary>
    public static string ToFunctionBody<TDelegate>(Expression<TDelegate> expression)
    {
        return ToFunctionBody((LambdaExpression)expression);
    }

    /// <summary>
    /// Converts a lambda expression to a JavaScript function body string
    /// suitable for use with <c>new Function(param1, param2, body)</c>.
    /// </summary>
    public static string ToFunctionBody(LambdaExpression expression)
    {
        ArgumentNullException.ThrowIfNull(expression);

        var sb = new StringBuilder();
        sb.Append("return ");
        EmitExpression(sb, expression.Body);
        sb.Append(';');
        return sb.ToString();
    }

    /// <summary>
    /// Gets the parameter names from a lambda expression, in order.
    /// Useful for constructing <c>new Function(param1, param2, ..., body)</c>.
    /// </summary>
    public static string[] GetParameterNames(LambdaExpression expression)
    {
        ArgumentNullException.ThrowIfNull(expression);
        return expression.Parameters.Select(p => p.Name!).ToArray();
    }

    private static void EmitLambda(StringBuilder sb, LambdaExpression lambda)
    {
        var parameters = lambda.Parameters;

        if (parameters.Count == 1)
        {
            sb.Append(parameters[0].Name);
        }
        else
        {
            sb.Append('(');
            for (int i = 0; i < parameters.Count; i++)
            {
                if (i > 0) sb.Append(", ");
                sb.Append(parameters[i].Name);
            }
            sb.Append(')');
        }

        sb.Append(" => ");

        if (lambda.Body is BlockExpression block)
        {
            EmitBlock(sb, block);
        }
        else
        {
            EmitExpression(sb, lambda.Body);
        }
    }

    private static void EmitBlock(StringBuilder sb, BlockExpression block)
    {
        sb.Append("{ ");
        for (int i = 0; i < block.Expressions.Count; i++)
        {
            var expr = block.Expressions[i];

            if (i == block.Expressions.Count - 1 && block.Type != typeof(void))
            {
                sb.Append("return ");
            }

            EmitExpression(sb, expr);
            sb.Append("; ");
        }
        sb.Append('}');
    }

    private static void EmitExpression(StringBuilder sb, Expression expr)
    {
        switch (expr)
        {
            case ConstantExpression constant:
                EmitConstant(sb, constant);
                break;

            case ParameterExpression param:
                sb.Append(param.Name);
                break;

            case BinaryExpression binary:
                EmitBinary(sb, binary);
                break;

            case UnaryExpression unary:
                EmitUnary(sb, unary);
                break;

            case ConditionalExpression conditional:
                EmitConditional(sb, conditional);
                break;

            case MemberExpression member:
                EmitMember(sb, member);
                break;

            case MethodCallExpression methodCall:
                EmitMethodCall(sb, methodCall);
                break;

            case InvocationExpression invocation:
                EmitInvocation(sb, invocation);
                break;

            case NewExpression newExpr:
                EmitNew(sb, newExpr);
                break;

            case NewArrayExpression newArray:
                EmitNewArray(sb, newArray);
                break;

            case MemberInitExpression memberInit:
                EmitMemberInit(sb, memberInit);
                break;

            case IndexExpression index:
                EmitIndex(sb, index);
                break;

            case LambdaExpression lambda:
                EmitLambda(sb, lambda);
                break;

            case DefaultExpression:
                EmitDefault(sb, expr.Type);
                break;

            case TypeBinaryExpression typeBinary:
                EmitTypeBinary(sb, typeBinary);
                break;

            case ListInitExpression listInit:
                EmitListInit(sb, listInit);
                break;

            default:
                throw new NotSupportedException(
                    $"Expression type '{expr.NodeType}' ({expr.GetType().Name}) is not supported.");
        }
    }

    private static void EmitConstant(StringBuilder sb, ConstantExpression constant)
    {
        switch (constant.Value)
        {
            case null:
                sb.Append("null");
                break;
            case Enum e:
                // serialize enums to get the kebab-case conversions
                // serialization adds the quotes, so we don't have to do that ourselves
                sb.Append(JsonSerializer.Serialize(e));
                break;
            case bool b:
                sb.Append(b ? "true" : "false");
                break;
            case string s:
                sb.Append('"');
                sb.Append(s.Replace("\\", "\\\\").Replace("\"", "\\\"")
                    .Replace("\n", "\\n").Replace("\r", "\\r").Replace("\t", "\\t"));
                sb.Append('"');
                break;
            case char c:
                sb.Append('"');
                sb.Append(c);
                sb.Append('"');
                break;
            case float f:
                sb.Append(f.ToString(CultureInfo.InvariantCulture));
                break;
            case double d:
                sb.Append(d.ToString(CultureInfo.InvariantCulture));
                break;
            case decimal m:
                sb.Append(m.ToString(CultureInfo.InvariantCulture));
                break;
            case IFormattable formattable:
                sb.Append(formattable.ToString(null, CultureInfo.InvariantCulture));
                break;
            default:
                sb.Append(constant.Value);
                break;
        }
    }

    private static void EmitBinary(StringBuilder sb, BinaryExpression binary)
    {
        if (binary.NodeType == ExpressionType.Coalesce)
        {
            EmitExpression(sb, binary.Left);
            sb.Append(" ?? ");
            EmitExpression(sb, binary.Right);
            return;
        }

        if (binary.NodeType == ExpressionType.ArrayIndex)
        {
            EmitExpression(sb, binary.Left);
            sb.Append('[');
            EmitExpression(sb, binary.Right);
            sb.Append(']');
            return;
        }

        bool needsParens = NeedsParentheses(binary);

        if (needsParens) sb.Append('(');
        EmitExpression(sb, binary.Left);
        sb.Append(' ');
        sb.Append(GetBinaryOperator(binary.NodeType));
        sb.Append(' ');
        EmitExpression(sb, binary.Right);
        if (needsParens) sb.Append(')');
    }

    private static void EmitUnary(StringBuilder sb, UnaryExpression unary)
    {
        switch (unary.NodeType)
        {
            case ExpressionType.Negate:
            case ExpressionType.NegateChecked:
                sb.Append('-');
                EmitWrapped(sb, unary.Operand);
                break;

            case ExpressionType.UnaryPlus:
                sb.Append('+');
                EmitWrapped(sb, unary.Operand);
                break;

            case ExpressionType.Not:
                if (unary.Type == typeof(bool))
                {
                    sb.Append('!');
                    EmitWrapped(sb, unary.Operand);
                }
                else
                {
                    sb.Append('~');
                    EmitWrapped(sb, unary.Operand);
                }
                break;

            case ExpressionType.OnesComplement:
                sb.Append('~');
                EmitWrapped(sb, unary.Operand);
                break;

            case ExpressionType.Convert:
            case ExpressionType.ConvertChecked:
                if (IsIntegerType(unary.Type) && IsFloatingPointType(unary.Operand.Type))
                {
                    sb.Append("Math.trunc(");
                    EmitExpression(sb, unary.Operand);
                    sb.Append(')');
                }
                else if (unary.Type == typeof(string))
                {
                    sb.Append("String(");
                    EmitExpression(sb, unary.Operand);
                    sb.Append(')');
                }
                else if (IsNumericType(unary.Type) && unary.Operand.Type == typeof(string))
                {
                    sb.Append("Number(");
                    EmitExpression(sb, unary.Operand);
                    sb.Append(')');
                }
                else
                {
                    EmitExpression(sb, unary.Operand);
                }
                break;

            case ExpressionType.TypeAs:
                EmitExpression(sb, unary.Operand);
                break;

            case ExpressionType.ArrayLength:
                EmitExpression(sb, unary.Operand);
                sb.Append(".length");
                break;

            case ExpressionType.Quote:
                EmitExpression(sb, unary.Operand);
                break;

            default:
                throw new NotSupportedException($"Unary expression type '{unary.NodeType}' is not supported.");
        }
    }

    private static void EmitConditional(StringBuilder sb, ConditionalExpression conditional)
    {
        sb.Append('(');
        EmitExpression(sb, conditional.Test);
        sb.Append(" ? ");
        EmitExpression(sb, conditional.IfTrue);
        sb.Append(" : ");
        EmitExpression(sb, conditional.IfFalse);
        sb.Append(')');
    }

    private static void EmitMember(StringBuilder sb, MemberExpression member)
    {
        // Closure capture: evaluate at conversion time and inline as constant
        if (member.Expression is ConstantExpression closureConstant
            && IsClosureType(closureConstant.Type))
        {
            var value = GetMemberValue(member.Member, closureConstant.Value);
            EmitConstant(sb, Expression.Constant(value, member.Type));
            return;
        }

        // Chained closure access
        if (member.Expression is MemberExpression innerMember
            && IsClosureAccess(innerMember))
        {
            var value = EvaluateClosureChain(member);
            EmitConstant(sb, Expression.Constant(value, member.Type));
            return;
        }

        // Special .NET property -> JS mappings
        if (TryEmitMappedMember(sb, member))
            return;

        // Math constants
        if (member.Member.DeclaringType == typeof(Math))
        {
            sb.Append("Math.");
            sb.Append(member.Member.Name);
            return;
        }

        if (member.Expression != null)
        {
            EmitExpression(sb, member.Expression);
            sb.Append('.');
        }

        sb.Append(ToCamelCase(member.Member.Name));
    }

    private static bool TryEmitMappedMember(StringBuilder sb, MemberExpression member)
    {
        var declaringType = member.Member.DeclaringType;
        var name = member.Member.Name;

        // String.Length -> .length
        if (declaringType == typeof(string) && name == "Length")
        {
            EmitExpression(sb, member.Expression!);
            sb.Append(".length");
            return true;
        }

        // Array.Length -> .length
        if (name == "Length" && declaringType?.IsArray == true)
        {
            EmitExpression(sb, member.Expression!);
            sb.Append(".length");
            return true;
        }

        // List/IList/ICollection.Count -> .length
        if (name == "Count" && declaringType != null
            && declaringType.IsGenericType
            && (declaringType.GetGenericTypeDefinition() == typeof(List<>)
                || declaringType.GetGenericTypeDefinition() == typeof(IList<>)
                || declaringType.GetGenericTypeDefinition() == typeof(ICollection<>)
                || declaringType.GetGenericTypeDefinition() == typeof(IReadOnlyCollection<>)
                || declaringType.GetGenericTypeDefinition() == typeof(IReadOnlyList<>)))
        {
            EmitExpression(sb, member.Expression!);
            sb.Append(".length");
            return true;
        }

        // Dictionary.Count -> .size
        if (name == "Count" && declaringType != null
            && declaringType.IsGenericType
            && declaringType.GetGenericTypeDefinition() == typeof(Dictionary<,>))
        {
            EmitExpression(sb, member.Expression!);
            sb.Append(".size");
            return true;
        }

        return false;
    }

    private static void EmitMethodCall(StringBuilder sb, MethodCallExpression call)
    {
        if (TryEmitMappedMethod(sb, call))
            return;

        if (call.Method.DeclaringType == typeof(Math))
        {
            EmitMathCall(sb, call);
            return;
        }

        if (call.Object == null)
        {
            if (call.Method.DeclaringType == typeof(Convert))
            {
                EmitConvertCall(sb, call);
                return;
            }

            sb.Append(call.Method.DeclaringType?.Name ?? "unknown");
            sb.Append('.');
            sb.Append(ToCamelCase(call.Method.Name));
            sb.Append('(');
            EmitArguments(sb, call.Arguments);
            sb.Append(')');
            return;
        }

        EmitExpression(sb, call.Object);
        sb.Append('.');
        sb.Append(ToCamelCase(call.Method.Name));
        sb.Append('(');
        EmitArguments(sb, call.Arguments);
        sb.Append(')');
    }

    private static bool TryEmitMappedMethod(StringBuilder sb, MethodCallExpression call)
    {
        var method = call.Method;
        var declaringType = method.DeclaringType;
        var name = method.Name;

        // --- String instance methods ---
        if (declaringType == typeof(string) && call.Object != null)
        {
            switch (name)
            {
                case "Contains":
                    EmitExpression(sb, call.Object);
                    sb.Append(".includes(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "StartsWith":
                    EmitExpression(sb, call.Object);
                    sb.Append(".startsWith(");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(')');
                    return true;

                case "EndsWith":
                    EmitExpression(sb, call.Object);
                    sb.Append(".endsWith(");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(')');
                    return true;

                case "ToLower" or "ToLowerInvariant":
                    EmitExpression(sb, call.Object);
                    sb.Append(".toLowerCase()");
                    return true;

                case "ToUpper" or "ToUpperInvariant":
                    EmitExpression(sb, call.Object);
                    sb.Append(".toUpperCase()");
                    return true;

                case "Trim":
                    EmitExpression(sb, call.Object);
                    sb.Append(".trim()");
                    return true;

                case "TrimStart":
                    EmitExpression(sb, call.Object);
                    sb.Append(".trimStart()");
                    return true;

                case "TrimEnd":
                    EmitExpression(sb, call.Object);
                    sb.Append(".trimEnd()");
                    return true;

                case "Substring":
                    EmitExpression(sb, call.Object);
                    sb.Append(".substring(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "Replace":
                    EmitExpression(sb, call.Object);
                    sb.Append(".replaceAll(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "Split":
                    EmitExpression(sb, call.Object);
                    sb.Append(".split(");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(')');
                    return true;

                case "IndexOf":
                    EmitExpression(sb, call.Object);
                    sb.Append(".indexOf(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "PadLeft":
                    EmitExpression(sb, call.Object);
                    sb.Append(".padStart(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "PadRight":
                    EmitExpression(sb, call.Object);
                    sb.Append(".padEnd(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;
            }
        }

        // --- String static methods ---
        if (declaringType == typeof(string))
        {
            switch (name)
            {
                case "IsNullOrEmpty":
                    sb.Append("(!");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(" || ");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(".length === 0)");
                    return true;

                case "IsNullOrWhiteSpace":
                    sb.Append("(!");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(" || ");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(".trim().length === 0)");
                    return true;

                case "Concat":
                    EmitExpression(sb, call.Arguments[0]);
                    for (int i = 1; i < call.Arguments.Count; i++)
                    {
                        sb.Append(" + ");
                        EmitExpression(sb, call.Arguments[i]);
                    }
                    return true;

                case "Join":
                    EmitExpression(sb, call.Arguments[1]);
                    sb.Append(".join(");
                    EmitExpression(sb, call.Arguments[0]);
                    sb.Append(')');
                    return true;
            }
        }

        // --- Console.WriteLine -> console.log ---
        if (declaringType == typeof(Console) && name == "WriteLine")
        {
            sb.Append("console.log(");
            EmitArguments(sb, call.Arguments);
            sb.Append(')');
            return true;
        }

        // --- Enumerable/LINQ extension methods ---
        if (declaringType == typeof(Enumerable))
        {
            return TryEmitLinqMethod(sb, call);
        }

        // --- List<T> instance methods ---
        if (declaringType != null && declaringType.IsGenericType
            && declaringType.GetGenericTypeDefinition() == typeof(List<>)
            && call.Object != null)
        {
            switch (name)
            {
                case "Add":
                    EmitExpression(sb, call.Object);
                    sb.Append(".push(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "Contains":
                    EmitExpression(sb, call.Object);
                    sb.Append(".includes(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "IndexOf":
                    EmitExpression(sb, call.Object);
                    sb.Append(".indexOf(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(')');
                    return true;

                case "RemoveAt":
                    EmitExpression(sb, call.Object);
                    sb.Append(".splice(");
                    EmitArguments(sb, call.Arguments);
                    sb.Append(", 1)");
                    return true;

                case "Reverse":
                    EmitExpression(sb, call.Object);
                    sb.Append(".reverse()");
                    return true;
            }
        }

        // --- Dictionary<K,V>.ContainsKey -> .has ---
        if (declaringType != null && declaringType.IsGenericType
            && declaringType.GetGenericTypeDefinition() == typeof(Dictionary<,>)
            && call.Object != null && name == "ContainsKey")
        {
            EmitExpression(sb, call.Object);
            sb.Append(".has(");
            EmitArguments(sb, call.Arguments);
            sb.Append(')');
            return true;
        }

        // --- object.ToString() -> String(obj) ---
        if (name == "ToString" && call.Arguments.Count == 0 && call.Object != null)
        {
            sb.Append("String(");
            EmitExpression(sb, call.Object);
            sb.Append(')');
            return true;
        }

        return false;
    }

    private static bool TryEmitLinqMethod(StringBuilder sb, MethodCallExpression call)
    {
        var name = call.Method.Name;
        var source = call.Arguments[0];

        switch (name)
        {
            case "Where":
                EmitExpression(sb, source);
                sb.Append(".filter(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Select":
                EmitExpression(sb, source);
                sb.Append(".map(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Any" when call.Arguments.Count == 1:
                EmitExpression(sb, source);
                sb.Append(".length > 0");
                return true;

            case "Any" when call.Arguments.Count == 2:
                EmitExpression(sb, source);
                sb.Append(".some(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "All":
                EmitExpression(sb, source);
                sb.Append(".every(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "First" when call.Arguments.Count == 1:
                EmitExpression(sb, source);
                sb.Append("[0]");
                return true;

            case "First" when call.Arguments.Count == 2:
                EmitExpression(sb, source);
                sb.Append(".find(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "FirstOrDefault" when call.Arguments.Count == 1:
                EmitExpression(sb, source);
                sb.Append("[0] ?? null");
                return true;

            case "FirstOrDefault" when call.Arguments.Count == 2:
                EmitExpression(sb, source);
                sb.Append(".find(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(") ?? null");
                return true;

            case "Count" when call.Arguments.Count == 1:
                EmitExpression(sb, source);
                sb.Append(".length");
                return true;

            case "Count" when call.Arguments.Count == 2:
                EmitExpression(sb, source);
                sb.Append(".filter(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(").length");
                return true;

            case "Sum" when call.Arguments.Count == 2:
                EmitExpression(sb, source);
                sb.Append(".reduce((acc, ");
                if (call.Arguments[1] is UnaryExpression { Operand: LambdaExpression sumLambda })
                {
                    sb.Append(sumLambda.Parameters[0].Name);
                    sb.Append(") => acc + ");
                    EmitExpression(sb, sumLambda.Body);
                    sb.Append(", 0)");
                }
                else
                {
                    sb.Append("x) => acc + x, 0)");
                }
                return true;

            case "Min" when call.Arguments.Count == 2:
                sb.Append("Math.min(...");
                EmitExpression(sb, source);
                sb.Append(".map(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append("))");
                return true;

            case "Max" when call.Arguments.Count == 2:
                sb.Append("Math.max(...");
                EmitExpression(sb, source);
                sb.Append(".map(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append("))");
                return true;

            case "OrderBy":
                EmitExpression(sb, source);
                sb.Append(".toSorted((a, b) => { const _a = (");
                EmitSortSelector(sb, call.Arguments[1], "a");
                sb.Append("), _b = (");
                EmitSortSelector(sb, call.Arguments[1], "b");
                sb.Append("); return _a < _b ? -1 : _a > _b ? 1 : 0; })");
                return true;

            case "OrderByDescending":
                EmitExpression(sb, source);
                sb.Append(".toSorted((a, b) => { const _a = (");
                EmitSortSelector(sb, call.Arguments[1], "a");
                sb.Append("), _b = (");
                EmitSortSelector(sb, call.Arguments[1], "b");
                sb.Append("); return _b < _a ? -1 : _b > _a ? 1 : 0; })");
                return true;

            case "Reverse":
                EmitExpression(sb, source);
                sb.Append(".toReversed()");
                return true;

            case "Distinct":
                sb.Append("[...new Set(");
                EmitExpression(sb, source);
                sb.Append(")]");
                return true;

            case "ToArray" or "ToList":
                sb.Append("[...");
                EmitExpression(sb, source);
                sb.Append(']');
                return true;

            case "Contains":
                EmitExpression(sb, source);
                sb.Append(".includes(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Concat":
                EmitExpression(sb, source);
                sb.Append(".concat(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Skip":
                EmitExpression(sb, source);
                sb.Append(".slice(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Take":
                EmitExpression(sb, source);
                sb.Append(".slice(0, ");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "SelectMany":
                EmitExpression(sb, source);
                sb.Append(".flatMap(");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;

            case "Aggregate" when call.Arguments.Count == 3:
                EmitExpression(sb, source);
                sb.Append(".reduce(");
                EmitExpression(sb, call.Arguments[2]);
                sb.Append(", ");
                EmitExpression(sb, call.Arguments[1]);
                sb.Append(')');
                return true;
        }

        return false;
    }

    private static void EmitSortSelector(StringBuilder sb, Expression selectorExpr, string paramName)
    {
        if (selectorExpr is UnaryExpression { NodeType: ExpressionType.Quote, Operand: LambdaExpression lambda })
        {
            var body = new ParameterReplacer(lambda.Parameters[0], paramName).Visit(lambda.Body);
            EmitExpression(sb, body);
        }
        else
        {
            sb.Append(paramName);
        }
    }

    private static void EmitMathCall(StringBuilder sb, MethodCallExpression call)
    {
        var name = call.Method.Name;
        var jsName = name switch
        {
            "Abs" => "abs",
            "Ceiling" => "ceil",
            "Floor" => "floor",
            "Round" => "round",
            "Sqrt" => "sqrt",
            "Pow" => "pow",
            "Log" when call.Arguments.Count == 1 => "log",
            "Log10" => "log10",
            "Log2" => "log2",
            "Max" => "max",
            "Min" => "min",
            "Sign" => "sign",
            "Truncate" => "trunc",
            "Sin" => "sin",
            "Cos" => "cos",
            "Tan" => "tan",
            "Asin" => "asin",
            "Acos" => "acos",
            "Atan" => "atan",
            "Atan2" => "atan2",
            "Exp" => "exp",
            _ => ToCamelCase(name)
        };

        // Math.Clamp -> Math.min(max, Math.max(min, value))
        if (name == "Clamp" && call.Arguments.Count == 3)
        {
            sb.Append("Math.min(");
            EmitExpression(sb, call.Arguments[2]);
            sb.Append(", Math.max(");
            EmitExpression(sb, call.Arguments[1]);
            sb.Append(", ");
            EmitExpression(sb, call.Arguments[0]);
            sb.Append("))");
            return;
        }

        // Math.Log with base -> Math.log(x) / Math.log(base)
        if (name == "Log" && call.Arguments.Count == 2)
        {
            sb.Append("(Math.log(");
            EmitExpression(sb, call.Arguments[0]);
            sb.Append(") / Math.log(");
            EmitExpression(sb, call.Arguments[1]);
            sb.Append("))");
            return;
        }

        sb.Append("Math.");
        sb.Append(jsName);
        sb.Append('(');
        EmitArguments(sb, call.Arguments);
        sb.Append(')');
    }

    private static void EmitConvertCall(StringBuilder sb, MethodCallExpression call)
    {
        var name = call.Method.Name;

        if (name.StartsWith("ToInt") || name.StartsWith("ToDouble") || name.StartsWith("ToSingle")
            || name.StartsWith("ToDecimal") || name.StartsWith("ToByte") || name.StartsWith("ToSByte")
            || name.StartsWith("ToInt16") || name.StartsWith("ToInt64") || name.StartsWith("ToUInt"))
        {
            sb.Append("Number(");
            EmitExpression(sb, call.Arguments[0]);
            sb.Append(')');
        }
        else if (name == "ToBoolean")
        {
            sb.Append("Boolean(");
            EmitExpression(sb, call.Arguments[0]);
            sb.Append(')');
        }
        else if (name == "ToString")
        {
            sb.Append("String(");
            EmitExpression(sb, call.Arguments[0]);
            sb.Append(')');
        }
        else
        {
            sb.Append("Convert.");
            sb.Append(ToCamelCase(name));
            sb.Append('(');
            EmitArguments(sb, call.Arguments);
            sb.Append(')');
        }
    }

    private static void EmitInvocation(StringBuilder sb, InvocationExpression invocation)
    {
        EmitExpression(sb, invocation.Expression);
        sb.Append('(');
        EmitArguments(sb, invocation.Arguments);
        sb.Append(')');
    }

    private static void EmitNew(StringBuilder sb, NewExpression newExpr)
    {
        var type = newExpr.Type;

        // Anonymous types -> JS object literal
        if (type.Name.StartsWith("<>")
            || type.GetCustomAttribute<CompilerGeneratedAttribute>() != null)
        {
            sb.Append("{ ");
            for (int i = 0; i < newExpr.Arguments.Count; i++)
            {
                if (i > 0) sb.Append(", ");
                sb.Append(ToCamelCase(newExpr.Members![i].Name));
                sb.Append(": ");
                EmitExpression(sb, newExpr.Arguments[i]);
            }
            sb.Append(" }");
            return;
        }

        // Dictionary -> new Map()
        if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(Dictionary<,>))
        {
            sb.Append("new Map()");
            return;
        }

        // List -> []
        if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(List<>))
        {
            sb.Append("[]");
            return;
        }

        // Default: new TypeName(args)
        sb.Append("new ");
        sb.Append(type.Name);
        sb.Append('(');
        EmitArguments(sb, newExpr.Arguments);
        sb.Append(')');
    }

    private static void EmitNewArray(StringBuilder sb, NewArrayExpression newArray)
    {
        if (newArray.NodeType == ExpressionType.NewArrayInit)
        {
            sb.Append('[');
            for (int i = 0; i < newArray.Expressions.Count; i++)
            {
                if (i > 0) sb.Append(", ");
                EmitExpression(sb, newArray.Expressions[i]);
            }
            sb.Append(']');
        }
        else
        {
            sb.Append("new Array(");
            EmitExpression(sb, newArray.Expressions[0]);
            sb.Append(')');
        }
    }

    private static void EmitMemberInit(StringBuilder sb, MemberInitExpression memberInit)
    {
        sb.Append("{ ");
        for (int i = 0; i < memberInit.Bindings.Count; i++)
        {
            if (i > 0) sb.Append(", ");
            var binding = memberInit.Bindings[i];
            sb.Append(ToCamelCase(binding.Member.Name));
            if (binding is MemberAssignment assignment)
            {
                sb.Append(": ");
                EmitExpression(sb, assignment.Expression);
            }
        }
        sb.Append(" }");
    }

    private static void EmitIndex(StringBuilder sb, IndexExpression index)
    {
        EmitExpression(sb, index.Object!);
        sb.Append('[');
        EmitArguments(sb, index.Arguments);
        sb.Append(']');
    }

    private static void EmitDefault(StringBuilder sb, Type type)
    {
        if (type == typeof(bool))
            sb.Append("false");
        else if (IsNumericType(type))
            sb.Append('0');
        else
            sb.Append("null");
    }

    private static void EmitTypeBinary(StringBuilder sb, TypeBinaryExpression typeBinary)
    {
        EmitExpression(sb, typeBinary.Expression);
        sb.Append(" instanceof ");
        sb.Append(typeBinary.TypeOperand.Name);
    }

    private static void EmitListInit(StringBuilder sb, ListInitExpression listInit)
    {
        var type = listInit.Type;
        if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(List<>))
        {
            sb.Append('[');
            for (int i = 0; i < listInit.Initializers.Count; i++)
            {
                if (i > 0) sb.Append(", ");
                EmitExpression(sb, listInit.Initializers[i].Arguments[0]);
            }
            sb.Append(']');
            return;
        }

        if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(Dictionary<,>))
        {
            sb.Append("new Map([");
            for (int i = 0; i < listInit.Initializers.Count; i++)
            {
                if (i > 0) sb.Append(", ");
                sb.Append('[');
                EmitExpression(sb, listInit.Initializers[i].Arguments[0]);
                sb.Append(", ");
                EmitExpression(sb, listInit.Initializers[i].Arguments[1]);
                sb.Append(']');
            }
            sb.Append("])");
            return;
        }

        sb.Append("new ");
        sb.Append(type.Name);
        sb.Append("()");
    }

    // --- Helpers ---

    private static void EmitArguments(StringBuilder sb, IReadOnlyList<Expression> arguments)
    {
        for (int i = 0; i < arguments.Count; i++)
        {
            if (i > 0) sb.Append(", ");
            EmitExpression(sb, arguments[i]);
        }
    }

    private static void EmitWrapped(StringBuilder sb, Expression expr)
    {
        bool needsParens = expr is BinaryExpression or ConditionalExpression;
        if (needsParens) sb.Append('(');
        EmitExpression(sb, expr);
        if (needsParens) sb.Append(')');
    }

    private static string GetBinaryOperator(ExpressionType type) => type switch
    {
        ExpressionType.Add or ExpressionType.AddChecked => "+",
        ExpressionType.Subtract or ExpressionType.SubtractChecked => "-",
        ExpressionType.Multiply or ExpressionType.MultiplyChecked => "*",
        ExpressionType.Divide => "/",
        ExpressionType.Modulo => "%",
        ExpressionType.Equal => "===",
        ExpressionType.NotEqual => "!==",
        ExpressionType.GreaterThan => ">",
        ExpressionType.GreaterThanOrEqual => ">=",
        ExpressionType.LessThan => "<",
        ExpressionType.LessThanOrEqual => "<=",
        ExpressionType.AndAlso => "&&",
        ExpressionType.OrElse => "||",
        ExpressionType.And => "&",
        ExpressionType.Or => "|",
        ExpressionType.ExclusiveOr => "^",
        ExpressionType.LeftShift => "<<",
        ExpressionType.RightShift => ">>",
        ExpressionType.Power => "**",
        ExpressionType.Assign => "=",
        ExpressionType.AddAssign or ExpressionType.AddAssignChecked => "+=",
        ExpressionType.SubtractAssign or ExpressionType.SubtractAssignChecked => "-=",
        ExpressionType.MultiplyAssign or ExpressionType.MultiplyAssignChecked => "*=",
        ExpressionType.DivideAssign => "/=",
        ExpressionType.ModuloAssign => "%=",
        ExpressionType.AndAssign => "&=",
        ExpressionType.OrAssign => "|=",
        ExpressionType.ExclusiveOrAssign => "^=",
        ExpressionType.LeftShiftAssign => "<<=",
        ExpressionType.RightShiftAssign => ">>=",
        _ => throw new NotSupportedException($"Binary operator '{type}' is not supported.")
    };

    private static bool NeedsParentheses(BinaryExpression binary)
    {
        return binary.NodeType is ExpressionType.AndAlso or ExpressionType.OrElse
            or ExpressionType.And or ExpressionType.Or or ExpressionType.ExclusiveOr;
    }

    private static string ToCamelCase(string name)
    {
        if (string.IsNullOrEmpty(name)) return name;
        if (char.IsLower(name[0])) return name;
        if (name.Length == 1) return name.ToLowerInvariant();

        if (name is "ID" or "URL" or "HTML" or "CSS" or "JSON" or "XML" or "SQL" or "API")
            return name.ToLowerInvariant();

        return char.ToLowerInvariant(name[0]) + name.Substring(1);
    }

    private static bool IsIntegerType(Type t) =>
        t == typeof(int) || t == typeof(long) || t == typeof(short) || t == typeof(byte)
        || t == typeof(uint) || t == typeof(ulong) || t == typeof(ushort) || t == typeof(sbyte);

    private static bool IsFloatingPointType(Type t) =>
        t == typeof(float) || t == typeof(double) || t == typeof(decimal);

    private static bool IsNumericType(Type t) =>
        IsIntegerType(t) || IsFloatingPointType(t);

    private static bool IsClosureType(Type type) =>
        type.Name.StartsWith("<>") || type.Name.Contains("DisplayClass")
        || type.GetCustomAttribute<CompilerGeneratedAttribute>() != null;

    private static bool IsClosureAccess(MemberExpression member)
    {
        if (member.Expression is ConstantExpression constant)
        {
            return IsClosureType(constant.Type);
        }
        return false;
    }

    private static object? GetMemberValue(MemberInfo member, object? instance)
    {
        return member switch
        {
            System.Reflection.FieldInfo field => field.GetValue(instance),
            PropertyInfo prop => prop.GetValue(instance),
            _ => throw new NotSupportedException(
                $"Member type '{member.MemberType}' is not supported for closure evaluation.")
        };
    }

    private static object? EvaluateClosureChain(MemberExpression expr)
    {
        var chain = new Stack<MemberInfo>();
        Expression current = expr;

        while (current is MemberExpression memberExpr)
        {
            chain.Push(memberExpr.Member);
            current = memberExpr.Expression!;
        }

        if (current is not ConstantExpression root)
            throw new InvalidOperationException("Closure chain must end at a ConstantExpression.");

        object? value = root.Value;
        while (chain.Count > 0)
        {
            value = GetMemberValue(chain.Pop(), value);
        }

        return value;
    }

    private sealed class ParameterReplacer : ExpressionVisitor
    {
        private readonly ParameterExpression _original;
        private readonly ParameterExpression _replacement;

        public ParameterReplacer(ParameterExpression original, string newName)
        {
            _original = original;
            _replacement = Expression.Parameter(original.Type, newName);
        }

        protected override Expression VisitParameter(ParameterExpression node)
        {
            return node == _original ? _replacement : base.VisitParameter(node);
        }
    }
}