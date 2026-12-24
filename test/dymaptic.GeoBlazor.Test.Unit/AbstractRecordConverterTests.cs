using System.Reflection;
using System.Text.Json;
using System.Text.Json.Serialization;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Results;
using dymaptic.GeoBlazor.Serialization;
using Barrier = dymaptic.GeoBlazor.Model.Barrier;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Pins converter coverage for the abstract records that can appear as a declared property or return type
///     (GeoBlazor issue #126). <c>ViewHit</c> carried <c>MultiTypeConverter&lt;ViewHit&gt;</c> while
///     <c>BaseImageMeasureResult</c>, <c>BaseImageMeasureParameters</c>, and <c>Barrier</c> did not, so
///     System.Text.Json threw
///     "Deserialization of interface or abstract types is not supported" for any of them instead of selecting
///     the concrete record the payload describes. Each supported base is deserialized here, and the coverage
///     rule itself is asserted over every abstract record in the Core surface.
/// </summary>
[TestClass]
public sealed class AbstractRecordConverterTests
{
    private static readonly JsonSerializerOptions options = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    /// <summary>
    ///     The abstract record bases whose concrete arms are shaped by protobuf-net rather than by
    ///     System.Text.Json carry no converter by design, so the coverage rule below skips that namespace.
    /// </summary>
    private const string ProtobufNamespace = "dymaptic.GeoBlazor.Serialization";

    [TestMethod]
    public void MeasureResultBaseResolvesTheConcreteImageHeightResult()
    {
        // `height` is carried by ImageHeightResult alone, so the converter's property-count fallback has a
        // single best match and the assertion does not depend on the order of the candidate set.
        const string json = """
                            {
                              "name": "raster",
                              "sensorName": "sensor",
                              "height": { "value": 12.5, "displayValue": "12.5" }
                            }
                            """;

        BaseImageMeasureResult? result = JsonSerializer.Deserialize<BaseImageMeasureResult>(json, options);

        Assert.IsInstanceOfType<ImageHeightResult>(result);
        Assert.AreEqual(12.5, ((ImageHeightResult)result).Height!.Value);
    }

    [TestMethod]
    public void MeasureParametersBaseResolvesTheConcreteImageAreaParameters()
    {
        // `areaUnit` is carried by ImageAreaParameters alone; `mosaicRule` and `pixelSize` sit on the base, so
        // they are supplied here only to exercise the inherited members of the concrete record.
        const string json = """
                            {
                              "mosaicRule": null,
                              "pixelSize": null,
                              "areaUnit": "square-meters"
                            }
                            """;

        BaseImageMeasureParameters? result = JsonSerializer.Deserialize<BaseImageMeasureParameters>(json, options);

        Assert.IsInstanceOfType<ImageAreaParameters>(result);
        Assert.AreEqual(ImageAreaUnit.SquareMeters, ((ImageAreaParameters)result).AreaUnit);
    }

    [TestMethod]
    public void BarrierBaseResolvesTheConcretePointBarrierByItsTypeDiscriminator()
    {
        const string json = """
                            { "type": "point-barrier", "name": "closed road" }
                            """;

        Barrier? result = JsonSerializer.Deserialize<Barrier>(json, options);

        Assert.IsInstanceOfType<PointBarrier>(result);
        Assert.AreEqual("closed road", ((PointBarrier)result).Name);
    }

    /// <summary>
    ///     A converter on an abstract base must not capture its concrete arms. System.Text.Json resolves a
    ///     type-level <c>JsonConverterAttribute</c> from the type itself, so if it were inherited,
    ///     <c>MultiTypeConverter.Write</c> would re-enter for the arm, the cycle guard would fire, and every
    ///     arm would serialize as <c>null</c>. <c>ViewHit</c> has relied on this for years and the measure
    ///     bases now rely on it too, so it is pinned rather than assumed.
    /// </summary>
    [TestMethod]
    public void ConcreteArmOfACoveredBaseSerializesItsOwnMembers()
    {
        // Declared as the base, so serialization enters MultiTypeConverter<Barrier>.Write and its cycle guard.
        Barrier barrier = new PointBarrier(Name: "closed road");

        string json = JsonSerializer.Serialize(barrier, options);

        Assert.AreNotEqual("null", json);
        StringAssert.Contains(json, "closed road");

        // And the base's converter reads that same payload back as the arm it came from.
        Barrier? restored = JsonSerializer.Deserialize<Barrier>(json, options);
        Assert.IsInstanceOfType<PointBarrier>(restored);
        Assert.AreEqual("closed road", ((PointBarrier)restored).Name);
    }

    [TestMethod]
    public void EveryAbstractRecordWithConcreteDescendantsCarriesAConverter()
    {
        Type[] covered = AbstractRecords()
            .Where(t => ConcreteDescendantsOf(t).Length > 0)
            .ToArray();

        Assert.IsNotEmpty(covered,
            "No abstract record with concrete descendants was found, so this rule asserted nothing.");

        var uncovered = covered
            .Where(t => t.GetCustomAttribute<JsonConverterAttribute>(inherit: false) is null)
            .Select(t => t.Name)
            .Order(StringComparer.Ordinal)
            .ToArray();

        Assert.IsEmpty(uncovered,
            "These abstract records have a concrete descendant but no [JsonConverter], so a payload that "
            + $"declares one of them as its type cannot be deserialized: {string.Join(", ", uncovered)}.");
    }

    [TestMethod]
    public void AbstractRecordsWithNoConcreteDescendantAreNeverADeclaredApiType()
    {
        // The other half of the coverage rule: a base that no concrete record derives from can never be
        // selected by MultiTypeConverter, so such a base must not reach the JSON surface as a constructor
        // parameter, property, return, or method parameter type. Reaching it there is the latent failure this rule catches.
        Type[] orphans = AbstractRecords()
            .Where(t => ConcreteDescendantsOf(t).Length == 0)
            .ToArray();

        Assert.IsNotEmpty(orphans, "Expected at least one abstract record with no concrete descendant.");

        List<string> references = [];

        foreach (Type type in GeoBlazorMetaData.GeoblazorTypes)
        {
            const BindingFlags flags = BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static;

            foreach (PropertyInfo property in type.GetProperties(flags))
            {
                Record(property.PropertyType);
            }

            foreach (ConstructorInfo constructor in type.GetConstructors(flags))
            {
                foreach (ParameterInfo parameter in constructor.GetParameters())
                {
                    Record(parameter.ParameterType);
                }
            }

            foreach (MethodInfo method in type.GetMethods(flags))
            {
                // A record synthesizes `<Clone>$`, whose return type is the record itself. That is the
                // record's own machinery rather than a place that declares the base as a member type.
                if (method.Name == "<Clone>$")
                {
                    continue;
                }

                Record(method.ReturnType);

                // A record also synthesizes its equality members, whose parameters are the record itself.
                if (method.Name is "Equals" or "op_Equality" or "op_Inequality")
                {
                    continue;
                }

                foreach (ParameterInfo parameter in method.GetParameters())
                {
                    Record(parameter.ParameterType);
                }
            }

            void Record(Type declared)
            {
                foreach (Type orphan in orphans)
                {
                    if (ContainsType(declared, orphan))
                    {
                        references.Add($"{type.Name}.{orphan.Name}");
                    }
                }
            }
        }

        string[] offenders = references.Distinct().Order(StringComparer.Ordinal).ToArray();

        Assert.IsEmpty(offenders,
            "A declared constructor parameter, property, return, or method parameter type resolves to an abstract "
            + "record with no concrete descendant, "
            + "so no converter can select an arm for it: " + string.Join(", ", offenders) + ".");
    }

    /// <summary>
    ///     The two measure bases' generated halves were updated by hand, because a generator run also sweeps and
    ///     relocates unrelated types across three repositories. This holds each hand-written line to the
    ///     record emitter's exact output and position (pinned on the CodeGen side by
    ///     <c>CSharpAbstractRecordConverterTests</c>), so the next real regeneration is a no-op for that line.
    /// </summary>
    [TestMethod]
    [DataRow("BaseImageMeasureResult", "Results/BaseImageMeasureResult.gb.cs")]
    [DataRow("BaseImageMeasureParameters", "Model/BaseImageMeasureParameters.gb.cs")]
    public async Task GeneratedFileCarriesTheConverterBeforeItsDeclaration(string typeName, string relativePath)
    {
        // The test binary runs from test/<project>/bin/<configuration>/<framework>/.
        string committed = await File.ReadAllTextAsync(System.IO.Path.Combine(AppContext.BaseDirectory,
            "../../../../../src/dymaptic.GeoBlazor", relativePath));
        string[] lines = committed.TrimStart('\ufeff').Replace("\r\n", "\n").Split('\n');

        int declaration = Array.FindIndex(lines, line => line.StartsWith($"public abstract partial record {typeName}("));

        Assert.IsGreaterThan(0, declaration,
            $"{relativePath} declares no 'public abstract partial record {typeName}('.");
        Assert.AreEqual($"[JsonConverter(typeof(MultiTypeConverter<{typeName}>))]", lines[declaration - 1].Trim());
    }

    /// <summary>
    ///     Every abstract record on the Core surface, minus the protobuf serialization records, whose arms are
    ///     shaped by protobuf-net and never read from JSON.
    /// </summary>
    private static IEnumerable<Type> AbstractRecords()
    {
        return GeoBlazorMetaData.GeoblazorTypes
            .Where(t => t is { IsClass: true, IsAbstract: true } && !t.IsInterface)
            .Where(IsRecord)
            .Where(t => t.Namespace != ProtobufNamespace);
    }

    /// <summary>
    ///     A C# record carries the compiler-generated <c>&lt;Clone&gt;$</c> method; an abstract class does not,
    ///     and the two need different converter guarantees.
    /// </summary>
    private static bool IsRecord(Type type)
    {
        return type
            .GetMethod("<Clone>$", BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Instance) is not null;
    }

    private static bool ContainsType(Type declaredType, Type targetType)
    {
        if (declaredType == targetType)
        {
            return true;
        }

        if (declaredType.HasElementType)
        {
            return ContainsType(declaredType.GetElementType()!, targetType);
        }

        return declaredType.IsGenericType
            && declaredType.GetGenericArguments().Any(argument => ContainsType(argument, targetType));
    }

    private static Type[] ConcreteDescendantsOf(Type baseType)
    {
        return
        [
            .. GeoBlazorMetaData.GeoblazorTypes
                .Where(t => t.IsAssignableTo(baseType) && t is { IsClass: true, IsAbstract: false })
        ];
    }
}
