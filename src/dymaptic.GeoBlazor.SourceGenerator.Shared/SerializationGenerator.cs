using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Collections.Immutable;
using System.Text;


namespace dymaptic.GeoBlazor.SourceGenerator.Shared;

/// <summary>
///     Generates serialization data for methods and classes marked with the appropriate attributes.
/// </summary>
public static class SerializationGenerator
{
    /// <summary>
    ///     Generates a serialization data class containing pre-analyzed serialization information for Protobuf serialization.
    /// </summary>
    /// <param name="context">The source production context for adding generated source and reporting diagnostics.</param>
    /// <param name="types">The collection of type declarations to analyze for serialization attributes.</param>
    /// <param name="protoMessageDefinitions">A dictionary of Protobuf message definitions keyed by type name.</param>
    /// <param name="showDialog">Whether to show progress dialog during generation.</param>
    /// <param name="sessionId">Optional session ID to identify the console dialog instance.</param>
    public static void GenerateSerializationDataClass(SourceProductionContext context,
        ImmutableArray<BaseTypeDeclarationSyntax> types,
        Dictionary<string, ProtoMessageDefinition> protoMessageDefinitions,
        bool showDialog, string? sessionId = null)
    {
        try
        {
            (string className, string source, ImmutableArray<Diagnostic> diagnostics) =
                BuildSerializationData(types, protoMessageDefinitions);

            // A skipped method record is not silent: it falls back to runtime parameter inference, and
            // these diagnostics are the only visible sign of that fallback. They are informational
            // because the build turns warnings into errors and a large share of methods are skipped.
            foreach (Diagnostic diagnostic in diagnostics)
            {
                context.ReportDiagnostic(diagnostic);
            }

            ProcessHelper.Log(nameof(SerializationGenerator),
                $"Generated serialized data class: {className}.g.cs",
                DiagnosticSeverity.Info,
                context, showDialog, sessionId);

            context.AddSource($"{className}.g.cs", source);
        }
        catch (Exception ex)
        {
            ProcessHelper.Log(nameof(SerializationGenerator),
                $"Error generating serialized data class: {ex}",
                DiagnosticSeverity.Error,
                context, showDialog, sessionId);
        }
    }

    /// <summary>
    ///     Builds the serialization data class source and one diagnostic for every method whose interop
    ///     call could not be read from syntax alone. Split out of
    ///     <see cref="GenerateSerializationDataClass" /> so a test can read both halves without a
    ///     <c>SourceProductionContext</c>, which cannot be constructed outside the Roslyn pipeline.
    /// </summary>
    /// <param name="types">The type declarations to analyze for serialization attributes.</param>
    /// <param name="protoMessageDefinitions">A dictionary of Protobuf message definitions keyed by type name.</param>
    internal static (string ClassName, string Source, ImmutableArray<Diagnostic> Diagnostics) BuildSerializationData(
        ImmutableArray<BaseTypeDeclarationSyntax> types,
        Dictionary<string, ProtoMessageDefinition> protoMessageDefinitions)
    {
        List<SerializableMethodRecord> serializedMethods = [];
        List<SkippedMethodRecord> skippedMethods = [];

        foreach (BaseTypeDeclarationSyntax type in types)
        {
            (List<SerializableMethodRecord> records, List<SkippedMethodRecord> skipped) =
                type.ToSerializableMethodRecords();

            serializedMethods.AddRange(records);
            skippedMethods.AddRange(skipped);
        }

        ImmutableArray<SerializableMethodRecord> serializedMethodsCollection = [.. serializedMethods];

        Dictionary<string, ProtoMessageDefinition> protoSerializableTypes = [];

        foreach (BaseTypeDeclarationSyntax type in types)
        {
            string typeName = type.Identifier.Text;

            if (type.AttributeLists.SelectMany(a => a.Attributes)
                .Any(a => a.Name.ToString() is ProtoSerializableAttribute))
            {
                if (protoMessageDefinitions.TryGetValue(typeName, out ProtoMessageDefinition? messageDefinition))
                {
                    protoSerializableTypes[typeName] = messageDefinition;
                }
            }

            // get the parent type
            string? parentTypeName = type.BaseList?
                .Types
                .FirstOrDefault(bt => protoMessageDefinitions.ContainsKey(bt.ToString()))
                ?
                .ToString();

            if (parentTypeName is not null)
            {
                // check parent type
                var parentType =
                    types.FirstOrDefault(bt => bt.Identifier.Text == parentTypeName);

                if (parentType?.AttributeLists.SelectMany(a => a.Attributes)
                    .Any(a => a.Name.ToString() is ProtoSerializableAttribute) == true)
                {
                    protoSerializableTypes[typeName] = protoMessageDefinitions[parentTypeName];
                }
            }
        }

        const string className = "GeoBlazorSerializationData";

        StringBuilder classBuilder = new($$"""
                                               // <auto-generated/>

                                               #nullable enable

                                               using System.Collections;

                                               namespace dymaptic.GeoBlazor.Serialization;

                                               /// <summary>
                                               ///     This class is generated by a source generator and contains pre-analyzed serialization information.
                                               /// </summary>
                                               internal static partial class {{className}}
                                               {
                                                   
                                               """);

        classBuilder.AppendLine(GenerateExtensionMethods(protoSerializableTypes));

        classBuilder.AppendLine(GenerateSerializableMethodRecords(serializedMethodsCollection));

        classBuilder.AppendLine("}");

        return (className, classBuilder.ToString(), BuildSkippedMethodDiagnostics(skippedMethods));
    }

    /// <summary>
    ///     Builds one diagnostic per skipped method record. Each diagnostic is anchored at the method's
    ///     identifier so the build log names the exact declaration that fell back to runtime inference.
    /// </summary>
    private static ImmutableArray<Diagnostic> BuildSkippedMethodDiagnostics(
        List<SkippedMethodRecord> skippedMethods)
    {
        return
        [
            ..skippedMethods.Select(skipped => Diagnostic.Create(SkippedMethodRecordDescriptor(),
                skipped.Method.Identifier.GetLocation(),
                skipped.ClassName,
                skipped.Method.Identifier.Text,
                skipped.Reason))
        ];
    }

    /// <summary>
    ///     The rule for a method whose interop call cannot be read from syntax alone. No record is
    ///     generated for such a method, so the runtime falls back to reflection-based parameter inference;
    ///     this diagnostic is the only visible sign of that fallback. It is informational rather than a
    ///     warning because the library builds with warnings as errors and a large share of methods
    ///     currently take the fallback, so a warning would fail every build.
    /// </summary>
    /// <remarks>
    ///     Built per call rather than held in a static field: a static <c>DiagnosticDescriptor</c> field
    ///     trips the analyzer release-tracking rule (RS2008), and this project ships as a source
    ///     generator, not a released analyzer package.
    /// </remarks>
    private static DiagnosticDescriptor SkippedMethodRecordDescriptor()
    {
        return new DiagnosticDescriptor(
            id: "GBSG001",
            title: "Serialized method parameter record skipped",
            messageFormat: "No serialization record was generated for '{0}.{1}' because {2}. "
                + "The call falls back to runtime parameter inference.",
            category: "Serialization",
            defaultSeverity: DiagnosticSeverity.Info,
            isEnabledByDefault: true);
    }

    private static string GenerateExtensionMethods(Dictionary<string, ProtoMessageDefinition> protoDefinitions)
    {
        StringBuilder readJsProtoStreamRefMethod = new("""
                                                           /// <summary>
                                                           ///     Convenience method to deserialize an <see cref="IJSStreamReference" /> to a specific type via protobuf.
                                                           /// </summary>
                                                           public static partial async Task<IProtobufSerializable?> ReadJsStreamReferenceAsProtobuf(this IJSStreamReference jsStreamReference, 
                                                               Type returnType, long? maxAllowedSize, CancellationToken cancellationToken)
                                                           {
                                                               maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;
                                                               await using Stream stream = await jsStreamReference.OpenReadStreamWithOwnershipAsync(
                                                                   maxAllowedSize.Value, cancellationToken);

                                                               string typeName = returnType.Name.Replace("SerializationRecord", "");

                                                               switch (typeName)
                                                               {

                                                       """);

        StringBuilder readJsProtoCollectionStreamRefMethod = new("""
                                                                     /// <summary>
                                                                     ///     Convenience method to deserialize an <see cref="IJSStreamReference" /> to a specific collection type via protobuf.
                                                                     /// </summary>
                                                                     public static partial async Task<IProtobufSerializable[]?> ReadJsStreamReferenceAsProtobufCollection(this IJSStreamReference jsStreamReference, 
                                                                         Type returnType, long? maxAllowedSize, CancellationToken cancellationToken)
                                                                     {
                                                                         maxAllowedSize ??= JsSyncManager.DefaultMaxPayloadSize;
                                                                         await using Stream stream = await jsStreamReference.OpenReadStreamWithOwnershipAsync(
                                                                             maxAllowedSize.Value, cancellationToken);

                                                                         string typeName = returnType.Name.Replace("SerializationRecord", "");

                                                                         switch (typeName)
                                                                         {

                                                                 """);

        StringBuilder protoTypeDictionary = new("""
                                                    /// <summary>
                                                    ///     A collection of types that can be serialized to Protobuf
                                                    /// </summary>
                                                    public static partial Dictionary<Type, Type> ProtoContractTypes => _protoContractTypes;
                                                    
                                                    private static readonly Dictionary<Type, Type> _protoContractTypes = new()
                                                    {

                                                """);

        StringBuilder protoCollectionTypeDictionary = new("""
                                                              /// <summary>
                                                              ///     A collection of types that can be serialized to Protobuf as collections of a specific Type
                                                              /// </summary>
                                                              public static partial Dictionary<Type, Type> ProtoCollectionTypes => _protoCollectionTypes;
                                                              
                                                              private static readonly Dictionary<Type, Type> _protoCollectionTypes = new()
                                                              {

                                                          """);

        StringBuilder protoMemberGenerationMethod = new("""
                                                            /// <summary>
                                                            ///     Convenience method to generate a Protobuf serialized parameter.
                                                            /// </summary>
                                                            public static partial object ToProtobufParameter(this object value, Type serializableType)
                                                            {
                                                                MemoryStream memoryStream = new();
                                                                switch (serializableType.Name)
                                                                {

                                                        """);

        StringBuilder protoCollectionGenerationMethod = new("""
                                                                /// <summary>
                                                                ///     Convenience method to generate a Protobuf serialized collection parameter.
                                                                /// </summary>
                                                                public static partial object ToProtobufCollectionParameter(this IList items, Type serializableType)
                                                                {
                                                                    MemoryStream memoryStream = new();
                                                                    string typeName = $"{serializableType.Name}Collection";
                                                                    switch (serializableType.Name)
                                                                    {

                                                            """);

        foreach (KeyValuePair<string, ProtoMessageDefinition> kvp in protoDefinitions.OrderBy(kvp => kvp.Key))
        {
            var protoSerializableType = kvp.Key;
            var definition = kvp.Value;

            if (definition.Name == "MapComponent")
            {
                continue;
            }

            var serializationRecordType = definition.Name + "SerializationRecord";
            var serializationCollectionRecordType = definition.Name + "CollectionSerializationRecord";

            var variableName = protoSerializableType.ToLowerFirstChar();

            protoTypeDictionary.AppendLine($$"""
                                                     { typeof({{protoSerializableType}}), typeof({{serializationRecordType}}) },
                                             """);

            protoCollectionTypeDictionary.AppendLine($$"""
                                                               { typeof({{protoSerializableType}}), typeof({{serializationCollectionRecordType}}) },
                                                       """);

            readJsProtoStreamRefMethod.AppendLine($$"""
                                                                case "{{protoSerializableType}}":
                                                                    {{serializationRecordType}} {{variableName}} =
                                                                        await ProtobufStreamReader.DeserializeAsync<{{serializationRecordType}}>(stream, jsStreamReference.Length, maxAllowedSize.Value, cancellationToken);
                                                                    if ({{variableName}}.IsNull)
                                                                    {
                                                                        return null;
                                                                    }
                                                                    return {{variableName}}.FromSerializationRecord();
                                                    """);

            readJsProtoCollectionStreamRefMethod.AppendLine($$"""
                                                                          case "{{protoSerializableType}}":
                                                                              {{serializationCollectionRecordType}} {{variableName}} =
                                                                                  await ProtobufStreamReader.DeserializeAsync<{{serializationCollectionRecordType}}>(stream, jsStreamReference.Length, maxAllowedSize.Value, cancellationToken);
                                                                              if ({{variableName}}.IsNull)
                                                                              {
                                                                                  return null;
                                                                              }
                                                                              return {{variableName}}
                                                              .Items?.Select(i => i.FromSerializationRecord()).OfType<IProtobufSerializable>().ToArray();
                                                              
                                                              """);

            if (definition.Name == "Attribute")
            {
                // Attribute is not a GeoBlazor type so skip next injection
                continue;
            }

            protoMemberGenerationMethod.AppendLine($$"""
                                                                 case "{{protoSerializableType}}":
                                                                     {{definition.Name}}SerializationRecord {{variableName}} = 
                                                                         (({{protoSerializableType}})value).ToProtobuf();
                                                                     Serializer.Serialize(memoryStream, {{variableName}});
                                                                     
                                                                     break;
                                                     """);

            protoCollectionGenerationMethod.AppendLine($$"""
                                                                     case "{{protoSerializableType}}":
                                                                         {{definition.Name}}CollectionSerializationRecord {{variableName}} = 
                                                                             new(items.Cast<{{protoSerializableType}}
                                                         >().Select(i => i.ToProtobuf()).ToArray());
                                                                         Serializer.Serialize(memoryStream, {{variableName}});
                                                                         
                                                                         break;
                                                         """);
        }

        protoTypeDictionary.AppendLine("    };");
        protoCollectionTypeDictionary.AppendLine("    };");

        readJsProtoStreamRefMethod.AppendLine("""
                                                      }

                                                      return null;
                                                  }
                                              """);

        readJsProtoCollectionStreamRefMethod.AppendLine("""
                                                                }

                                                                return null;
                                                            }
                                                        """);

        protoMemberGenerationMethod.AppendLine("""
                                                       }

                                                       if (JsSyncManager.ParameterShouldStream(memoryStream.Length))
                                                       {
                                                           memoryStream.Seek(0, SeekOrigin.Begin);

                                                           return new DotNetStreamReference(memoryStream);
                                                       }
                                                       
                                                       byte[] data = memoryStream.ToArray();
                                                       memoryStream.Dispose();
                                                       
                                                       return data;
                                                   }
                                               """);

        protoCollectionGenerationMethod.AppendLine("""
                                                           }

                                                           if (JsSyncManager.ParameterShouldStream(memoryStream.Length))
                                                           {
                                                               memoryStream.Seek(0, SeekOrigin.Begin);

                                                               return new DotNetStreamReference(memoryStream);
                                                           }
                                                           
                                                           byte[] data = memoryStream.ToArray();
                                                           memoryStream.Dispose();
                                                           
                                                           return data;
                                                       }
                                                   """);

        return $"""
                {readJsProtoStreamRefMethod}

                {readJsProtoCollectionStreamRefMethod}

                {protoMemberGenerationMethod}

                {protoCollectionGenerationMethod}

                {protoTypeDictionary}

                {protoCollectionTypeDictionary}
                """;
    }

    private static string GenerateSerializableMethodRecords(
        ImmutableArray<SerializableMethodRecord> serializedMethodsCollection)
    {
        StringBuilder outputBuilder = new("""
                                              /// <summary>
                                              ///     A collection of serializable methods and their parameters/return types.
                                              /// </summary>
                                              public static partial Dictionary<string, SerializableMethodRecord[]> SerializableMethods => _serializableMethods;

                                              private static readonly Dictionary<string, SerializableMethodRecord[]> _serializableMethods = new()
                                              {

                                          """);

        List<IGrouping<string, SerializableMethodRecord>> classGroups = serializedMethodsCollection
            .GroupBy(m => m.ClassName)
            .ToList();

        for (int i = 0; i < classGroups.Count; i++)
        {
            IGrouping<string, SerializableMethodRecord> classGroup = classGroups[i];

            outputBuilder.AppendLine($$"""
                                               ["{{classGroup.Key}}"] = 
                                                   [
                                       """);

            List<SerializableMethodRecord> methodRecords = classGroup.ToList();

            for (int j = 0; j < methodRecords.Count; j++)
            {
                SerializableMethodRecord methodRecord = methodRecords[j];

                if (methodRecord.Parameters.Contains("T")
                    || methodRecord.Parameters.Contains("T?")
                    || (methodRecord.ReturnType == "T")
                    || (methodRecord.ReturnType == "T?")
                    || (methodRecord.ReturnType == "T[]")
                    || (methodRecord.ReturnType == "T[]?")
                    || (methodRecord.ReturnType?.Contains("<T>") == true))
                {
                    continue;
                }

                outputBuilder.AppendLine($$"""
                                                           new SerializableMethodRecord("{{methodRecord.MethodName.ToLowerFirstChar()}}",
                                                               [
                                           """);

                IReadOnlyList<string> parameters = methodRecord.Parameters;

                for (int k = 0; k < parameters.Count; k++)
                {
                    string param = parameters[k];
                    outputBuilder.Append(GenerateSerializableParameterRecord(param, 24));

                    if (k < parameters.Count - 1)
                    {
                        outputBuilder.AppendLine(",");
                    }
                    else
                    {
                        outputBuilder.AppendLine();
                    }
                }

                if (methodRecord.ReturnType != null)
                {
                    outputBuilder.AppendLine("                    ],");
                    outputBuilder.Append(GenerateSerializableParameterRecord(methodRecord.ReturnType, 20));

                    if (j < methodRecords.Count - 1)
                    {
                        outputBuilder.AppendLine("),");
                    }
                    else
                    {
                        outputBuilder.AppendLine(")");
                    }
                }
                else
                {
                    if (j < methodRecords.Count - 1)
                    {
                        outputBuilder.AppendLine("                ]),");
                    }
                    else
                    {
                        outputBuilder.AppendLine("                ]");
                    }
                }
            }

            if (i < classGroups.Count - 1)
            {
                outputBuilder.AppendLine("       ],");
            }
            else
            {
                outputBuilder.AppendLine("       ]");
            }
        }

        outputBuilder.AppendLine("    };");

        return outputBuilder.ToString();
    }

    private static string GenerateSerializableParameterRecord(string value, int indent)
    {
        bool isNullable = value.EndsWith("?");
        string trimmedValue = value.Replace("?", ""); // replace all ?, even in the inner single type
        string isNullableText = isNullable ? "true" : "false";
        string? singleType = null;

        if (trimmedValue.EndsWith("[]")) // check against the trimmed version without ?
        {
            // use untrimmed value again to restore ? in the single types
            int arrayStart = value.IndexOf("[", StringComparison.OrdinalIgnoreCase);
            singleType = value.Substring(0, arrayStart);
        }
        else if (value.Contains("<") && trimmedValue.Contains(">"))
        {
            // use param.Value again to restore ? in the single types
            int genericStart = value.IndexOf("<", StringComparison.OrdinalIgnoreCase);
            string genericArguments = value.Substring(genericStart + 1, trimmedValue.Length - genericStart - 2);

            // A multi-argument generic (Dictionary<TKey, TValue>, and any other two-parameter generic) has no
            // single contained type. Slicing the text between the outer angle brackets used to keep the inner
            // comma, which emitted `typeof(ObjectId, ModelInfo[])` and broke the generated file (CS0443,
            // CS1003, CS1026). Publish no contained type in that case; the runtime only reads SingleType for
            // an IList parameter or a protobuf return type, neither of which a dictionary is.
            singleType = HasTopLevelComma(genericArguments) ? null : genericArguments;
        }

        bool singleTypeIsNullable = singleType?.EndsWith("?") == true;
        string singleTypeIsNullableText = singleTypeIsNullable ? "true" : "false";
        singleType = singleType?.Replace("?", "");

        string collectionText = singleType is null
            ? "null"
            : $"typeof({singleType})";

        string padding = new(' ', indent);

        return $"""
                {padding}new SerializableParameterRecord(typeof({trimmedValue}), {isNullableText}, 
                {padding}    {collectionText}, {singleTypeIsNullableText})
                """;
    }

    /// <summary>
    ///     True when <paramref name="genericArguments" /> holds a comma outside any nested generic argument,
    ///     i.e. the type has more than one type argument.
    /// </summary>
    private static bool HasTopLevelComma(string genericArguments)
    {
        int depth = 0;

        foreach (char c in genericArguments)
        {
            switch (c)
            {
                case '<':
                    depth++;
                    break;
                case '>':
                    depth--;
                    break;
                case ',' when depth == 0:
                    return true;
            }
        }

        return false;
    }

    private static (List<SerializableMethodRecord> Records, List<SkippedMethodRecord> Skipped)
        ToSerializableMethodRecords(this BaseTypeDeclarationSyntax typeSyntax)
    {
        List<MethodDeclarationSyntax> methods = typeSyntax
            .ChildNodes()
            .OfType<MethodDeclarationSyntax>()
            .Where(m => m.AttributeLists
                .SelectMany(a => a.Attributes)
                .Any(attr => attr.Name.ToString() == SerializedMethodAttributeName))
            .ToList();

        List<SerializableMethodRecord> methodRecords = [];
        List<SkippedMethodRecord> skippedRecords = [];

        foreach (MethodDeclarationSyntax method in methods)
        {
            string returnType = method.ReturnType.ToString();

            if (returnType.StartsWith("Task<") || returnType.StartsWith("ValueTask<"))
            {
                int bracketIndex = returnType.IndexOf('<');
                returnType = returnType.Substring(bracketIndex + 1, returnType.Length - bracketIndex - 2);
            }

            // Records must describe the arguments actually pushed into the interop `params object?[]`,
            // not the declared parameter list; the two differ (omitted CancellationToken, substituted
            // abort signal, options collapsed into an anonymous object) and a record built from the
            // declaration never binds at runtime.
            ParameterResolution resolution = ResolveInvokedParameters(method);

            if (resolution.ParameterTypes is null)
            {
                // A wrong record binds at runtime and silently mis-serializes, whereas no record falls
                // back to correct runtime inference. The skip is reported, never silent.
                skippedRecords.Add(new SkippedMethodRecord(typeSyntax.Identifier.Text, method,
                    resolution.SkipReason!));

                continue;
            }

            SerializableMethodRecord record = new(typeSyntax.Identifier.Text,
                method.Identifier.Text,
                resolution.ParameterTypes,
                returnType);

            methodRecords.Add(record);
        }

        return (methodRecords, skippedRecords);
    }

    /// <summary>
    ///     Builds the ordered parameter types from the arguments passed to the interop call in the method
    ///     body. The list is positional rather than keyed, so two arguments that share an identifier keep
    ///     their own slots. Returns a skip reason when the method must be left out: a wrong record binds
    ///     at runtime and silently mis-serializes, whereas no record falls back to correct runtime
    ///     inference.
    /// </summary>
    private static ParameterResolution ResolveInvokedParameters(MethodDeclarationSyntax method)
    {
        List<(InvocationExpressionSyntax Call, int FixedArgCount)> candidates = [];

        foreach (InvocationExpressionSyntax invocation in method.DescendantNodes()
                     .OfType<InvocationExpressionSyntax>())
        {
            string? calleeName = GetInvokedMethodName(invocation.Expression);

            if (calleeName is null || !interopFixedArgCounts.TryGetValue(calleeName, out int fixedArgCount))
            {
                continue;
            }

            // Blazor's own IJSObjectReference.InvokeAsync/InvokeVoidAsync share these names. Every
            // GeoBlazor wrapper puts the CancellationToken in the last fixed slot, so that slot
            // discriminates them and simultaneously proves the argument list is long enough.
            if (!IsCancellationTokenArgument(invocation, fixedArgCount - 1, method))
            {
                continue;
            }

            candidates.Add((invocation, fixedArgCount));
        }

        if (candidates.Count == 0)
        {
            return new ParameterResolution(null, "no GeoBlazor interop call was recognized in its body");
        }

        if (candidates.Count > 1)
        {
            return new ParameterResolution(null,
                "more than one GeoBlazor interop call was recognized in its body");
        }

        (InvocationExpressionSyntax interopCall, int prefixLength) = candidates[0];
        SeparatedSyntaxList<ArgumentSyntax> arguments = interopCall.ArgumentList.Arguments;

        // A named argument shifts positions and invalidates the fixed-prefix arithmetic.
        if (arguments.Any(a => a.NameColon is not null))
        {
            return new ParameterResolution(null, "the interop call passes a named argument");
        }

        List<string> parameterTypes = [];

        for (int i = prefixLength; i < arguments.Count; i++)
        {
            ExpressionSyntax argument = arguments[i].Expression;

            if (argument is AnonymousObjectCreationExpressionSyntax)
            {
                // Mirrors what JsSyncManager.CreateParameterRecord infers for an anonymous type.
                parameterTypes.Add("object");

                continue;
            }

            if (argument is not IdentifierNameSyntax identifier)
            {
                // Member access, literals, casts, nested calls, conditionals: not resolvable from syntax.
                return new ParameterResolution(null,
                    $"argument {i - prefixLength} is a {argument.Kind()} rather than an identifier");
            }

            string name = identifier.Identifier.Text;

            // A `params` identifier stands for N arguments, so it cannot fill a single record slot.
            if (method.ParameterList.Parameters
                    .FirstOrDefault(p => p.Identifier.Text == name)?
                    .Modifiers.Any(m => m.IsKind(SyntaxKind.ParamsKeyword)) == true)
            {
                return new ParameterResolution(null,
                    $"argument '{name}' is a params parameter, which stands for more than one slot");
            }

            string? argumentType = ResolveParameterType(method, name) ?? ResolveLocalType(method, name);

            if (argumentType is null)
            {
                return new ParameterResolution(null,
                    $"the type of argument '{name}' is not declared in the method signature or in a typed local");
            }

            parameterTypes.Add(argumentType);
        }

        return new ParameterResolution(parameterTypes, null);
    }

    private static string? GetInvokedMethodName(ExpressionSyntax callee)
    {
        return callee switch
        {
            MemberAccessExpressionSyntax memberAccess => memberAccess.Name.Identifier.Text,
            MemberBindingExpressionSyntax memberBinding => memberBinding.Name.Identifier.Text,
            SimpleNameSyntax simpleName => simpleName.Identifier.Text,
            _ => null
        };
    }

    private static bool IsCancellationTokenArgument(InvocationExpressionSyntax invocation, int index,
        MethodDeclarationSyntax method)
    {
        SeparatedSyntaxList<ArgumentSyntax> arguments = invocation.ArgumentList.Arguments;

        if ((index < 0) || (index >= arguments.Count) ||
            arguments[index].Expression is not IdentifierNameSyntax identifier)
        {
            return false;
        }

        string name = identifier.Identifier.Text;
        string? type = ResolveParameterType(method, name) ?? ResolveLocalType(method, name);

        if (type is null)
        {
            return false;
        }

        // Compare on the last dotted segment so System.Threading.CancellationToken also matches.
        string trimmed = type.TrimEnd('?');
        int lastDot = trimmed.LastIndexOf('.');

        return ((lastDot < 0) ? trimmed : trimmed.Substring(lastDot + 1)) == "CancellationToken";
    }

    private static string? ResolveParameterType(MethodDeclarationSyntax method, string name)
    {
        ParameterSyntax? parameter = method.ParameterList.Parameters
            .FirstOrDefault(p => p.Identifier.Text == name);

        // A `params` identifier stands for N arguments, so it cannot fill a single record slot.
        if (parameter?.Type is null || parameter.Modifiers.Any(m => m.IsKind(SyntaxKind.ParamsKeyword)))
        {
            return null;
        }

        return parameter.Type.ToString();
    }

    private static string? ResolveLocalType(MethodDeclarationSyntax method, string name)
    {
        foreach (LocalDeclarationStatementSyntax local in method.DescendantNodes()
                     .OfType<LocalDeclarationStatementSyntax>())
        {
            // `var` carries no type information without a semantic model.
            if (local.Declaration.Type.IsVar)
            {
                continue;
            }

            if (local.Declaration.Variables.Any(v => v.Identifier.Text == name))
            {
                return local.Declaration.Type.ToString();
            }
        }

        return null;
    }

    // Count of fixed arguments preceding the `params object?[]` in each interop wrapper (receiver excluded
    // for the two extension methods). The CancellationToken always occupies the last fixed slot.
    private static readonly Dictionary<string, int> interopFixedArgCounts = new()
    {
        // LogicComponent.InvokeAsync<T>(className, method, maxAllowedSize, cancellationToken, ...)
        ["InvokeAsync"] = 4,
        // JsSyncManager.InvokeJsMethod<T>(method, className, maxAllowedSize, cancellationToken, ...)
        ["InvokeJsMethod"] = 4,
        // LogicComponent.InvokeVoidAsync(className, method, cancellationToken, ...)
        ["InvokeVoidAsync"] = 3,
        // JsSyncManager.InvokeVoidJsMethod(method, className, cancellationToken, ...)
        ["InvokeVoidJsMethod"] = 3
    };

    /// <summary>
    ///     The parameter types read from a method's interop call, in call order, or the reason the call
    ///     could not be read. <see cref="ParameterTypes" /> is null exactly when the method is skipped.
    /// </summary>
    private sealed class ParameterResolution(List<string>? parameterTypes, string? skipReason)
    {
        /// <summary>The parameter type names, in call order, or null when the method is skipped.</summary>
        public List<string>? ParameterTypes { get; } = parameterTypes;

        /// <summary>Why the interop arguments could not be resolved, or null when they were.</summary>
        public string? SkipReason { get; } = skipReason;
    }

    /// <summary>
    ///     A method whose interop arguments could not be resolved from syntax alone, so no record was
    ///     generated for it and the runtime falls back to reflection-based inference.
    /// </summary>
    private sealed class SkippedMethodRecord(string className, MethodDeclarationSyntax method, string reason)
    {
        /// <summary>The name of the class that declares the method.</summary>
        public string ClassName { get; } = className;

        /// <summary>The method declaration, which anchors the reported diagnostic.</summary>
        public MethodDeclarationSyntax Method { get; } = method;

        /// <summary>Why the interop arguments could not be resolved.</summary>
        public string Reason { get; } = reason;
    }

    private const string SerializedMethodAttributeName = "SerializedMethod";
    private const string ProtoSerializableAttribute = "ProtobufSerializable";
}

/// <summary>
///     Represents metadata about a method marked for serialization, including its class, name, parameters, and return
///     type.
/// </summary>
/// <param name="ClassName">The name of the class containing the method.</param>
/// <param name="MethodName">The name of the method.</param>
/// <param name="Parameters">The parameter type names, in call order.</param>
/// <param name="ReturnType">The return type of the method, or null if void.</param>
public record SerializableMethodRecord(
    string ClassName,
    string MethodName,
    IReadOnlyList<string> Parameters,
    string ReturnType)
{
    /// <summary>
    ///     The name of the class containing the method.
    /// </summary>
    public string ClassName { get; } = ClassName;

    /// <summary>
    ///     The name of the method.
    /// </summary>
    public string MethodName { get; } = MethodName;

    /// <summary>
    ///     The parameter type names, in call order.
    /// </summary>
    public IReadOnlyList<string> Parameters { get; } = Parameters;

    /// <summary>
    ///     The return type of the method, or null if void.
    /// </summary>
    public string? ReturnType { get; } = ReturnType;
}