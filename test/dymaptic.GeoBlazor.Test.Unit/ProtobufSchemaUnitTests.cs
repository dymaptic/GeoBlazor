using dymaptic.GeoBlazor.Components;
using System.Reflection;
using System.Text.RegularExpressions;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Tests the Protobuf schema that the generator writes to <c>Scripts/geoblazorProto.ts</c> and that the JS
///     side hands to protobufjs at startup.
/// </summary>
/// <remarks>
///     protobufjs resolves every field's type while it builds a message's decoder, and throws
///     <c>no such Type or Enum '&lt;name&gt;'</c> on the first type it cannot find, no matter which field the
///     payload carries. A field typed as an enum therefore makes its whole message undecodable while the schema
///     declares no <c>enum</c> block, and the JS reader swallows that throw and returns <c>null</c> (see
///     <c>BaseComponent.parseDotNetUint8Array</c>), so the failure surfaces as silently absent data rather than as
///     an error.
/// </remarks>
[TestClass]
public class ProtobufSchemaUnitTests
{
    /// <summary>
    ///     Every message field whose type is an enum declared in this assembly must resolve to an
    ///     <c>enum</c> block carrying that enum's member names and values, because those numbers are exactly
    ///     what protobuf-net writes on the wire.
    /// </summary>
    [TestMethod]
    public void GeneratedSchema_DeclaresAnEnumForEveryEnumTypedField()
    {
        var (messages, enums, fieldTypes) = ParseSchema(ReadGeneratedSchema());

        Assert.IsNotEmpty(messages, "Expected the generated schema to declare messages.");

        var coreEnums = typeof(MapComponent).Assembly.GetTypes()
            .Where(t => t.IsEnum)
            .ToLookup(t => t.Name, StringComparer.Ordinal);

        var nonScalarFieldTypes = fieldTypes
            .Where(t => !protoScalarTypes.Contains(t))
            .Distinct(StringComparer.Ordinal)
            .OrderBy(t => t, StringComparer.Ordinal)
            .ToList();

        // Every type a message field names has to be declared, whichever kind it is. protobufjs builds a
        // message's whole decoder the first time that message is decoded and throws on the first name it cannot
        // resolve, so one undeclared name costs the message and not only the field. This is the assertion the enum
        // blocks exist for, and it is deliberately wider than enums: an interface name that survives the
        // C#-to-protobuf type conversion lands here the same way an enum name does.
        foreach (var typeName in nonScalarFieldTypes.Where(t => !messages.Contains(t)))
        {
            Assert.IsTrue(enums.ContainsKey(typeName),
                $"The schema types a message field as '{typeName}' but declares neither 'message {typeName}' nor "
                + $"'enum {typeName}', so protobufjs cannot build a decoder for the message that field belongs to.");
        }

        var enumTypedFields = nonScalarFieldTypes
            .Where(t => !messages.Contains(t) && coreEnums.Contains(t))
            .ToList();

        // A name that is both a declared message and an enum in this assembly would leave the field resolving to
        // the wrong kind, so the payload would be read with the wrong wire type instead of failing loudly.
        foreach (var enumName in nonScalarFieldTypes.Where(coreEnums.Contains))
        {
            Assert.DoesNotContain(enumName, messages,
                $"The schema declares both an enum and a message named '{enumName}', so a field typed with it "
                + "resolves to the wrong kind.");
        }

        // The 3D symbol properties are the smallest message in the schema that carries an enum-typed field,
        // and the field names are what protobufjs reports when the enum is missing.
        Assert.Contains("DominantSizeAxis", enumTypedFields,
            "Expected a message field typed as DominantSizeAxis.");

        Assert.Contains("RotationOrder", enumTypedFields,
            "Expected a message field typed as RotationOrder.");

        foreach (var enumName in enumTypedFields)
        {
            List<Type> candidates = coreEnums[enumName].ToList();

            Assert.HasCount(1, candidates,
                $"Expected exactly one '{enumName}' enum in this assembly to compare the schema block against, "
                + $"but found {candidates.Count}. The schema keys its enum blocks by the simple type name, so an "
                + "ambiguous name makes the comparison meaningless.");

            Type enumType = candidates[0];
            Dictionary<string, int> declaredMembers = enums[enumName];

            Dictionary<string, int> expectedMembers = enumType
                .GetFields(BindingFlags.Public | BindingFlags.Static)
                .ToDictionary(f => f.Name, f => Convert.ToInt32(f.GetValue(null)));

            CollectionAssert.AreEquivalent(expectedMembers.Keys.ToList(), declaredMembers.Keys.ToList(),
                $"The 'enum {enumName}' block declared in the schema does not carry the members of " +
                $"{enumType.FullName}.");

            foreach ((string memberName, int memberValue) in expectedMembers)
            {
                Assert.AreEqual(memberValue, declaredMembers[memberName],
                    $"The 'enum {enumName}' block declares {memberName} = {declaredMembers[memberName]}, but " +
                    $"{enumType.FullName}.{memberName} is {memberValue} on the C# side, which is what protobuf-net " +
                    "writes on the wire.");
            }
        }
    }

    /// <summary>
    ///     Reads the generated schema from beside the test assembly, where the test project copies it out of the
    ///     Core project so the test sees what the generator last wrote rather than what a stale build left behind.
    /// </summary>
    private static string ReadGeneratedSchema()
    {
        string path = Path.Combine(AppContext.BaseDirectory, "geoblazorProto.ts");

        Assert.IsTrue(File.Exists(path), $"Expected the generated Protobuf schema at {path}.");

        string typescript = File.ReadAllText(path);
        int start = typescript.IndexOf('`');
        int end = typescript.LastIndexOf('`');

        Assert.IsTrue(start >= 0 && end > start,
            "Expected geoblazorProto.ts to carry the schema inside a template literal.");

        return typescript[(start + 1)..end];
    }

    /// <summary>
    ///     Reads the schema's message names, enum blocks, and message field type names.
    /// </summary>
    private static (HashSet<string> Messages, Dictionary<string, Dictionary<string, int>> Enums,
        List<string> FieldTypes) ParseSchema(string schema)
    {
        HashSet<string> messages = new(StringComparer.Ordinal);
        Dictionary<string, Dictionary<string, int>> enums = new(StringComparer.Ordinal);
        List<string> fieldTypes = [];
        Dictionary<string, int>? openEnum = null;

        foreach (string rawLine in schema.Split('\n'))
        {
            // The generated file carries CRLF line endings, so the end-anchored patterns below need the
            // carriage return gone.
            string line = rawLine.TrimEnd('\r');
            Match messageMatch = messageRegex.Match(line);

            if (messageMatch.Success)
            {
                messages.Add(messageMatch.Groups[1].Value);
                openEnum = null;

                continue;
            }

            Match enumMatch = enumRegex.Match(line);

            if (enumMatch.Success)
            {
                openEnum = new Dictionary<string, int>(StringComparer.Ordinal);
                enums[enumMatch.Groups[1].Value] = openEnum;

                continue;
            }

            if (line.TrimStart().StartsWith('}'))
            {
                openEnum = null;

                continue;
            }

            if (openEnum is not null)
            {
                Match memberMatch = enumMemberRegex.Match(line);

                if (memberMatch.Success)
                {
                    openEnum[memberMatch.Groups[1].Value] = int.Parse(memberMatch.Groups[2].Value);
                }

                continue;
            }

            Match fieldMatch = fieldRegex.Match(line);

            if (fieldMatch.Success)
            {
                fieldTypes.Add(fieldMatch.Groups[1].Value);
            }
        }

        return (messages, enums, fieldTypes);
    }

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

    private static readonly Regex messageRegex = new(@"^message (?<name>\w+) \{", RegexOptions.Compiled);
    private static readonly Regex enumRegex = new(@"^enum (?<name>\w+) \{", RegexOptions.Compiled);
    private static readonly Regex enumMemberRegex = new(@"^\s+(?<name>\w+) = (?<value>-?\d+);$", RegexOptions.Compiled);
    // The type group is deliberately wider than a proto identifier: a C# type name that survives the conversion
    // with its generic brackets attached, such as ICollection<double>, has to reach the declaration check above
    // rather than being skipped as an unrecognized line.
    private static readonly Regex fieldRegex = new(@"^\s+(?:repeated )?(?<type>\S+) \w+ = \d+;$",
        RegexOptions.Compiled);
}