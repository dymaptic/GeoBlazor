using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Collections.Immutable;
using System.Text;


namespace dymaptic.GeoBlazor.SourceGenerator.Shared;

/// <summary>
///     Generates Protobuf definitions by invoking the ProtoGen project.
/// </summary>
public static class ProtobufDefinitionsGenerator
{
    public static Dictionary<string, ProtoMessageDefinition> UpdateProtobufDefinitions(SourceProductionContext context,
        ImmutableArray<BaseTypeDeclarationSyntax> types, ImmutableArray<EnumDeclarationSyntax> enumTypes,
        string corePath, bool showDialog, string? sessionId = null)
    {
        ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
            "Updating Protobuf definitions...",
            DiagnosticSeverity.Info,
            context, showDialog, sessionId);

        // fetch protobuf definitions
        var (protoTypeContent, protoDefinitions) = Generate(context, types, enumTypes, showDialog, sessionId);

        var typescriptContent = $"""
                                 export const protoTypeDefinitions: string = `
                                 {protoTypeContent}
                                 `;
                                 """;

        var destinationPath = Path.Combine(corePath, "Scripts", "geoblazorProto.ts");

        if (File.Exists(destinationPath))
        {
            var existingContent = File.ReadAllText(destinationPath, Encoding.UTF8);

            if (existingContent == typescriptContent)
            {
                ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                    "Protobuf definitions up-to-date. Skipping write.",
                    DiagnosticSeverity.Info,
                    context, showDialog, sessionId);

                return protoDefinitions;
            }
        }

        File.WriteAllText(destinationPath, typescriptContent, Encoding.UTF8);

        ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
            "Protobuf definitions updated successfully.",
            DiagnosticSeverity.Info,
            context, showDialog, sessionId);

        return protoDefinitions;
    }

    public static Dictionary<string, ProtoMessageDefinition> ExtractProtobufDefinitions(
        ImmutableArray<BaseTypeDeclarationSyntax> types, SourceProductionContext context, bool showDialog,
        string? sessionId = null)
    {
        var definitions = new Dictionary<string, ProtoMessageDefinition>();
        const string protoContractAttribute = "ProtoContract";

        foreach (var type in types)
        {
            if (type.AttributeLists.SelectMany(a => a.Attributes)
                .All(a => a.Name.ToString() != protoContractAttribute))
            {
                if (type.Identifier.Text.EndsWith("SerializationRecord")
                    && (type.Identifier.Text != "MapComponentSerializationRecord")
                    && (type.Identifier.Text != "MapComponentCollectionSerializationRecord"))
                {
                    ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                        $"Processing syntax node: {type.Identifier.Text}, which is a SerializationRecord without ProtoContract attribute. Attributes: {string.Join(", ",
                                type.AttributeLists.SelectMany(al => al.Attributes.SelectMany(a => a.ToString())))}",
                        DiagnosticSeverity.Warning,
                        context, showDialog, sessionId);
                }

                continue;
            }

            try
            {
                var messageDef = ExtractMessageDefinition(type);

                if (messageDef != null)
                {
                    definitions[messageDef.Name] = messageDef;
                }
            }
            catch (Exception ex)
            {
                ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                    $"Error processing syntax node {type.Identifier.Text}: {ex.Message}",
                    DiagnosticSeverity.Warning,
                    context, showDialog, sessionId);
            }
        }

        return definitions;
    }

    /// <summary>
    ///     Extracts the enum definitions a message field can reference. proto3 resolves every field's type, and
    ///     protobufjs throws while it builds a message's decoder on the first type it cannot find, so an enum a
    ///     field names has to be declared or the whole message becomes undecodable.
    /// </summary>
    /// <remarks>
    ///     The result holds only fully readable enums. A member value written as an expression this reader cannot
    ///     follow would put a number in the schema that disagrees with what protobuf-net writes, and a decode
    ///     would then succeed with the wrong value; leaving the enum out keeps the failure visible instead. The
    ///     schema test that reads the generated file fails on any enum-typed field whose enum is undeclared, so an
    ///     omission does not pass unnoticed. Empty enums, which several widget-name enums in this project are, have
    ///     no valid proto3 form and are left out the same way. Member values are copied as the C# enum declares
    ///     them, so an enum whose first member is not zero reaches the schema that way; protobufjs accepts it, which
    ///     matters because protobufjs is the only reader, while protoc would reject it.
    /// </remarks>
    public static Dictionary<string, ProtoEnumDefinition> ExtractEnumDefinitions(
        ImmutableArray<EnumDeclarationSyntax> enums)
    {
        var definitions = new Dictionary<string, ProtoEnumDefinition>();

        foreach (var enumSyntax in enums)
        {
            var definition = ExtractEnumDefinition(enumSyntax);

            if (definition is not null)
            {
                definitions[definition.Name] = definition;
            }
        }

        return definitions;
    }

    private static ProtoEnumDefinition? ExtractEnumDefinition(EnumDeclarationSyntax syntaxNode)
    {
        var definition = new ProtoEnumDefinition { Name = syntaxNode.Identifier.Text };
        var nextValue = 0;

        foreach (var member in syntaxNode.Members)
        {
            var value = nextValue;

            if ((member.EqualsValue is not null) && !TryReadEnumValue(member.EqualsValue.Value, out value))
            {
                return null;
            }

            definition.Members.Add(new ProtoEnumMemberDefinition { Name = member.Identifier.Text, Value = value });
            nextValue = value + 1;
        }

        return definition.Members.Count > 0 ? definition : null;
    }

    private static bool TryReadEnumValue(ExpressionSyntax expression, out int value)
    {
        switch (expression)
        {
            case LiteralExpressionSyntax literal when int.TryParse(literal.Token.ValueText, out value):
                return true;
            case PrefixUnaryExpressionSyntax negation
                when negation.OperatorToken.IsKind(SyntaxKind.MinusToken)
                && TryReadEnumValue(negation.Operand, out var operandValue):
                value = -operandValue;

                return true;
            default:
                value = 0;

                return false;
        }
    }

    /// <summary>
    ///     Generates the schema text and returns it with the definitions it was built from, so no state has to
    ///     survive between calls in the compiler process.
    /// </summary>
    private static (string Content, Dictionary<string, ProtoMessageDefinition> Definitions) Generate(
        SourceProductionContext context, ImmutableArray<BaseTypeDeclarationSyntax> types,
        ImmutableArray<EnumDeclarationSyntax> enumTypes, bool showDialog, string? sessionId = null)
    {
        try
        {
            ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                "Generating Protobuf schema",
                DiagnosticSeverity.Info,
                context, showDialog, sessionId);

            // Extract protobuf definitions from syntax nodes. The extraction is syntax-only and the pipeline already
            // memoizes on its inputs, so the results are held per call rather than in a static cache that would
            // outlive this compilation inside the compiler process.
            var protoDefinitions = ExtractProtobufDefinitions(types, context, showDialog, sessionId);
            var enumDefinitions = ExtractEnumDefinitions(enumTypes);

            ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                $"Extracted {protoDefinitions.Count} Protobuf message definitions and {enumDefinitions.Count} enum definitions.",
                DiagnosticSeverity.Info,
                context, showDialog, sessionId);

            // Generate new proto file content
            var newProtoContent = GenerateProtoFileContent(protoDefinitions, enumDefinitions);

            ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                "Protobuf schema generation complete",
                DiagnosticSeverity.Info,
                context, showDialog, sessionId);

            return (newProtoContent, protoDefinitions);
        }
        catch (Exception ex)
        {
            ProcessHelper.Log(nameof(ProtobufDefinitionsGenerator),
                $"Error generating Protobuf definitions: {ex.Message}",
                DiagnosticSeverity.Error,
                context, showDialog, sessionId);

            return (string.Empty, []);
        }
    }

    private static ProtoMessageDefinition? ExtractMessageDefinition(BaseTypeDeclarationSyntax syntaxNode)
    {
        // Get ProtoContract attribute to find the message name
        var protoContractAttr = syntaxNode.AttributeLists
            .SelectMany(al => al.Attributes)
            .FirstOrDefault(a => a.Name.ToString().Contains("ProtoContract"));

        if (protoContractAttr == null)
        {
            return null;
        }

        // Extract the Name parameter from ProtoContract attribute
        var messageName = syntaxNode.Identifier.Text;

        var nameArg = protoContractAttr.ArgumentList?.Arguments
            .FirstOrDefault(arg => arg.NameEquals?.Name.Identifier.Text == "Name");

        if (nameArg is { Expression: LiteralExpressionSyntax literal })
        {
            messageName = literal.Token.ValueText;
        }

        var fields = new List<ProtoFieldDefinition>();
        var protoIncludeFields = new List<ProtoIncludeDefinition>();

        // Extract ProtoInclude attributes for oneof fields
        var protoIncludeAttrs = syntaxNode.AttributeLists
            .SelectMany(al => al.Attributes)
            .Where(a => a.Name.ToString().Contains("ProtoInclude"));

        var baseType = syntaxNode.BaseList?.Types.FirstOrDefault();
        var geoBlazorTypeIsInterface = false;

        if (!messageName.EndsWith("Collection") && baseType is not null)
        {
            var baseTypeName = baseType.Type.ToString();
            var innerTypeIndex = baseTypeName.IndexOf("<", StringComparison.OrdinalIgnoreCase) + 1;

            var geoBlazorTypeName =
                baseTypeName.Substring(innerTypeIndex, baseTypeName.Length - innerTypeIndex - 1);

            if ((geoBlazorTypeName[0] == 'I') && char.IsUpper(geoBlazorTypeName[1]))
            {
                geoBlazorTypeIsInterface = true;
            }
        }

        foreach (var includeAttr in protoIncludeAttrs)
        {
            if (includeAttr.ArgumentList?.Arguments.Count >= 2)
            {
                var tagArg = includeAttr.ArgumentList.Arguments[0].Expression;
                var typeArg = includeAttr.ArgumentList.Arguments[1].Expression;

                if (tagArg is LiteralExpressionSyntax tagLiteral &&
                    int.TryParse(tagLiteral.Token.ValueText, out var tag))
                {
                    var typeName = ExtractTypeFromExpression(typeArg);
                    protoIncludeFields.Add(new ProtoIncludeDefinition { Tag = tag, TypeName = typeName });
                }
            }
        }

        // Extract fields with ProtoMember attributes
        foreach (var member in syntaxNode.ChildNodes())
        {
            if (member is PropertyDeclarationSyntax property)
            {
                var protoMemberAttr = property.AttributeLists
                    .SelectMany(al => al.Attributes)
                    .FirstOrDefault(a => a.Name.ToString().Contains("ProtoMember"));

                if (protoMemberAttr is { ArgumentList.Arguments.Count: > 0 })
                {
                    var fieldNumber = protoMemberAttr.ArgumentList.Arguments[0].Expression;

                    if (fieldNumber is LiteralExpressionSyntax fieldNumLiteral &&
                        int.TryParse(fieldNumLiteral.Token.ValueText, out var num))
                    {
                        var fieldType = ConvertCSharpTypeToProtoType(property.Type.ToString());

                        fields.Add(new ProtoFieldDefinition
                        {
                            Type = fieldType,
                            Name = property.Identifier.Text.ToLowerFirstChar(),
                            Number = num
                        });
                    }
                }
            }
        }

        return new ProtoMessageDefinition
        {
            Name = messageName,
            Fields = fields.OrderBy(f => f.Number).ToList(),
            ProtoIncludes = protoIncludeFields.OrderBy(p => p.Tag).ToList(),
            GeoBlazorTypeIsInterface = geoBlazorTypeIsInterface
        };
    }

    private static string ExtractTypeFromExpression(ExpressionSyntax expression)
    {
        // Handle typeof(TypeName) expression
        if (expression is TypeOfExpressionSyntax typeOfExpr)
        {
            return typeOfExpr.Type.ToString();
        }

        return expression.ToString();
    }

    private static string ConvertCSharpTypeToProtoType(string csharpType)
    {
        // Check if it's an array type (need repeated keyword)
        var isRepeated = (csharpType.Contains("[]") && (csharpType != "byte[]") && (csharpType != "byte[]?"))
            || csharpType.Contains("IEnumerable")
            || csharpType.Contains("List<");

        // Remove nullable markers and array indicators
        var cleanType = csharpType.Replace("?", "").Trim();

        if (isRepeated)
        {
            cleanType = cleanType.Replace("[]", "")
                .Replace("IEnumerable<", "")
                .Replace("IReadOnlyList<", "")
                .Replace("IList<", "")
                .Replace("List<", "")
                .Replace(">", "")
                .Trim();
        }

        // Map C# types to proto types
        var protoType = cleanType switch
        {
            "string" => "string",
            "int" => "int32",
            "long" => "int64",
            "double" => "double",
            "float" => "float",
            "bool" => "bool",
            "byte[]" => "bytes",
            _ when cleanType.Contains("SerializationRecord") => cleanType.Replace("SerializationRecord", ""),
            _ => cleanType
        };

        return isRepeated ? $"repeated {protoType}" : protoType;
    }

    private static string GenerateProtoFileContent(Dictionary<string, ProtoMessageDefinition> definitions,
        Dictionary<string, ProtoEnumDefinition> enumDefinitions)
    {
        var sb = new StringBuilder();

        // Header
        sb.AppendLine("syntax = \"proto3\";");
        sb.AppendLine("package dymaptic.GeoBlazor.Serialization;");
        sb.AppendLine("import \"google/protobuf/empty.proto\";");
        sb.AppendLine();

        // Enums come before the messages that reference them. protobufjs resolves every field's type while it
        // builds a message's decoder and throws on the first unresolved one, so a message field typed as an enum
        // needs the enum declared for that message to decode at all.
        foreach (var enumDefinition in GetReferencedEnumDefinitions(definitions, enumDefinitions))
        {
            sb.AppendLine($"enum {enumDefinition.Name} {{");

            // A repeated member value is a C# alias. protobuf3 rejects a repeated id unless the enum allows it, and
            // protobufjs throws "duplicate id" while parsing the whole schema, which would take every message down
            // with it. The option has to precede the members, because the parser reads it as it adds each one.
            if (HasRepeatedValue(enumDefinition))
            {
                sb.AppendLine("   option allow_alias = true;");
            }

            foreach (var member in enumDefinition.Members)
            {
                sb.AppendLine($"   {member.Name} = {member.Value};");
            }

            sb.AppendLine("}");
        }

        // First, generate regular message definitions (those without ProtoIncludes or with both fields and includes)
        foreach (var def in definitions.Values.OrderBy(d => d.Name))
        {
            if ((def.Name == "MapComponent") || (def.Name == "MapComponentCollection"))
            {
                continue; // Handle these special cases separately
            }

            sb.AppendLine($"message {def.Name} {{");

            // Generate regular fields
            foreach (var field in def.Fields)
            {
                sb.AppendLine($"   {field.Type} {field.Name} = {field.Number};");
            }

            sb.AppendLine("}");
        }

        // Generate MapComponent with oneof for all the serialization records
        if (definitions.TryGetValue("MapComponent", out var mapComponentDef) && mapComponentDef.ProtoIncludes.Any())
        {
            sb.AppendLine("message MapComponent {");
            sb.AppendLine("   oneof subtype {");

            foreach (var include in mapComponentDef.ProtoIncludes)
            {
                var typeName = include.TypeName.Replace("SerializationRecord", "");
                sb.AppendLine($"      {typeName} {typeName} = {include.Tag};");
            }

            sb.AppendLine("   }");
            sb.AppendLine("}");
        }

        // Generate MapComponentCollection with oneof for all the collection types
        if (definitions.TryGetValue("MapComponentCollection", out var collectionDef) &&
            collectionDef.ProtoIncludes.Any())
        {
            sb.AppendLine("message MapComponentCollection {");
            sb.AppendLine("   oneof subtype {");

            foreach (var include in collectionDef.ProtoIncludes)
            {
                var typeName = include.TypeName.Replace("SerializationRecord", "");
                sb.AppendLine($"      {typeName} {typeName} = {include.Tag};");
            }

            sb.AppendLine("   }");
            sb.AppendLine("}");
        }

        return sb.ToString();
    }

    /// <summary>
    ///     Returns the enum definitions the generated message fields reference, in a deterministic order. A field
    ///     type that is neither a scalar nor a declared message and has no matching enum is left alone: the schema
    ///     cannot describe it, and inventing a declaration for it would misread its bytes.
    /// </summary>
    private static IEnumerable<ProtoEnumDefinition> GetReferencedEnumDefinitions(
        Dictionary<string, ProtoMessageDefinition> definitions,
        Dictionary<string, ProtoEnumDefinition> enumDefinitions)
    {
        var messageNames = new HashSet<string>(definitions.Keys, StringComparer.Ordinal);

        return definitions.Values
            .SelectMany(d => d.Fields)
            .Select(f => GetFieldTypeName(f.Type))
            .Where(t => !protoScalarTypes.Contains(t))
            .Where(t => !messageNames.Contains(t))
            .Distinct(StringComparer.Ordinal)
            .Where(enumDefinitions.ContainsKey)
            .Select(t => enumDefinitions[t])
            .OrderBy(d => d.Name, StringComparer.Ordinal);
    }

    private static string GetFieldTypeName(string fieldType) =>
        fieldType.StartsWith(REPEATED_FIELD_PREFIX, StringComparison.Ordinal)
            ? fieldType.Substring(REPEATED_FIELD_PREFIX.Length)
            : fieldType;

    private static bool HasRepeatedValue(ProtoEnumDefinition enumDefinition)
    {
        var values = new HashSet<int>();

        return enumDefinition.Members.Any(m => !values.Add(m.Value));
    }

    private const string REPEATED_FIELD_PREFIX = "repeated ";

    /// <summary>
    ///     The Protobuf scalar types, which name themselves and need no declaration in the schema.
    /// </summary>
    private static readonly HashSet<string> protoScalarTypes = new(StringComparer.Ordinal)
    {
        "double",
        "float",
        "int32",
        "int64",
        "uint32",
        "uint64",
        "sint32",
        "sint64",
        "fixed32",
        "fixed64",
        "sfixed32",
        "sfixed64",
        "bool",
        "string",
        "bytes"
    };
}

/// <summary>
///     Represents a Protobuf message definition extracted from a C# type with ProtoContract attribute.
/// </summary>
public class ProtoMessageDefinition
{
    /// <summary>
    ///     The name of the Protobuf message, derived from the ProtoContract Name parameter or the type identifier.
    /// </summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>
    ///     The list of fields in this message, extracted from properties with ProtoMember attributes.
    /// </summary>
    public List<ProtoFieldDefinition> Fields { get; set; } = new();

    /// <summary>
    ///     The list of ProtoInclude definitions for polymorphic serialization (oneof fields).
    /// </summary>
    public List<ProtoIncludeDefinition> ProtoIncludes { get; set; } = new();

    /// <summary>
    ///     Indicates whether the corresponding GeoBlazor type is an interface.
    /// </summary>
    public bool GeoBlazorTypeIsInterface { get; set; }
}

/// <summary>
///     Represents a field within a Protobuf message definition.
/// </summary>
public class ProtoFieldDefinition
{
    /// <summary>
    ///     The Protobuf type of the field (e.g., "string", "int32", "repeated Message").
    /// </summary>
    public string Type { get; set; } = string.Empty;

    /// <summary>
    ///     The name of the field in camelCase format.
    /// </summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>
    ///     The field number from the ProtoMember attribute, used for wire format encoding.
    /// </summary>
    public int Number { get; set; }
}

/// <summary>
///     Represents a Protobuf enum definition extracted from a C# enum declaration.
/// </summary>
public class ProtoEnumDefinition
{
    /// <summary>
    ///     The name of the Protobuf enum, which is the C# enum's type name.
    /// </summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>
    ///     The members of the enum, in declaration order.
    /// </summary>
    public List<ProtoEnumMemberDefinition> Members { get; set; } = new();
}

/// <summary>
///     Represents a member of a Protobuf enum definition.
/// </summary>
public class ProtoEnumMemberDefinition
{
    /// <summary>
    ///     The name of the member, which is the C# enum member's name.
    /// </summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>
    ///     The member's value, which is the number protobuf-net writes for it.
    /// </summary>
    public int Value { get; set; }
}

/// <summary>
///     Represents a ProtoInclude attribute definition for polymorphic type hierarchies.
/// </summary>
public class ProtoIncludeDefinition
{
    /// <summary>
    ///     The tag number used to identify this subtype in the Protobuf oneof field.
    /// </summary>
    public int Tag { get; set; }

    /// <summary>
    ///     The name of the included subtype.
    /// </summary>
    public string TypeName { get; set; } = string.Empty;
}