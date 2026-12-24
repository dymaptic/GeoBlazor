using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Renderers;
using dymaptic.GeoBlazor.Components.Symbols;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Serialization round-trips for types that lived in the Pro assembly before the Core and Pro merge. The
///     converters and protobuf records used to reach these types by name through <c>ProAssembly</c>, and after the
///     merge those lookups silently returned null, so a Multipoint or a group layer could not come back to C#.
/// </summary>
[TestClass]
public class FormerlyProTypeSerializationTests
{
    [TestMethod]
    public void MultipointRoundTripsThroughGeometryConverter()
    {
        var multipoint = new Multipoint(points: [new Point(x: 1, y: 2), new Point(x: 3, y: 4)],
            spatialReference: new SpatialReference(4326));

        string json = JsonSerializer.Serialize<Geometry>(multipoint, GeoBlazorSerialization.JsonSerializerOptions);
        Geometry? result = JsonSerializer.Deserialize<Geometry>(json, GeoBlazorSerialization.JsonSerializerOptions);

        Multipoint restored = AssertIsExactly<Multipoint>(result);
        Assert.AreEqual(2, restored.Points?.Count);
        Assert.AreEqual(3, restored.Points![1].X);
        Assert.AreEqual(4, restored.Points[1].Y);
    }

    [TestMethod]
    public void MultipointRoundTripsThroughProtobufRecord()
    {
        var multipoint = new Multipoint(points: [new Point(x: 1, y: 2), new Point(x: 3, y: 4)],
            spatialReference: new SpatialReference(4326));

        GeometrySerializationRecord record = multipoint.ToProtobuf();
        Multipoint restored = AssertIsExactly<Multipoint>(record.FromSerializationRecord());

        Assert.AreEqual(multipoint.Id, restored.Id);
        Assert.AreEqual(2, restored.Points?.Count);
        Assert.AreEqual(1, restored.Points![0].X);
        Assert.AreEqual(2, restored.Points[0].Y);
    }

    [TestMethod]
    public void GroupLayerRoundTripsThroughLayerConverter()
    {
        var layer = new GroupLayer(title: "Group");

        string json = JsonSerializer.Serialize<Layer>(layer, GeoBlazorSerialization.JsonSerializerOptions);
        Layer? result = JsonSerializer.Deserialize<Layer>(json, GeoBlazorSerialization.JsonSerializerOptions);

        GroupLayer restored = AssertIsExactly<GroupLayer>(result);
        Assert.AreEqual("Group", restored.Title);
    }

    [TestMethod]
    public void WebStyleSymbolRoundTripsThroughSymbolConverter()
    {
        var symbol = new WebStyleSymbol(name: "tree", styleName: "EsriRealisticTreesStyle");

        string json = JsonSerializer.Serialize<Symbol>(symbol, GeoBlazorSerialization.JsonSerializerOptions);
        Symbol? result = JsonSerializer.Deserialize<Symbol>(json, GeoBlazorSerialization.JsonSerializerOptions);

        WebStyleSymbol restored = AssertIsExactly<WebStyleSymbol>(result);
        Assert.AreEqual("tree", restored.Name);
        Assert.AreEqual("EsriRealisticTreesStyle", restored.StyleName);
    }

    [TestMethod]
    public void WebStyleSymbolRoundTripsThroughProtobufRecord()
    {
        var symbol = new WebStyleSymbol(name: "tree", styleName: "EsriRealisticTreesStyle");

        SymbolSerializationRecord record = symbol.ToProtobuf();
        WebStyleSymbol restored = AssertIsExactly<WebStyleSymbol>(record.FromSerializationRecord());

        Assert.AreEqual(symbol.Id, restored.Id);
        Assert.AreEqual("tree", restored.Name);
        Assert.AreEqual("EsriRealisticTreesStyle", restored.StyleName);
    }

    /// <summary>
    ///     Walks the whole CIM reconstruction chain: the symbol reference, its inner symbol, a primitive override
    ///     with its value expression, and a size variation. Each link used to be a by-name lookup, and two of them
    ///     (the override list type and the expression info constructor) were wrong even when the lookup succeeded.
    /// </summary>
    [TestMethod]
    public void CIMSymbolRoundTripsThroughProtobufRecord()
    {
        var expressionInfo = new CIMExpressionInfo("$feature.SIZE", "size", CIMExpressionReturnType.Numeric, "Size");
        var reference = new CIMSymbolReference(
            primitiveOverrides: [new CIMPrimitiveOverride("$feature.COLOR", "marker", "Size", expressionInfo)],
            scaleDependentSizeVariation: [new CIMScaleDependentSizeVariation(scale: 1000, size: 12)],
            symbol: new CIMPointSymbol());
        var symbol = new CIMSymbol(data: reference);

        SymbolSerializationRecord record = symbol.ToProtobuf();
        CIMSymbol restored = AssertIsExactly<CIMSymbol>(record.FromSerializationRecord());

        CIMSymbolReference restoredReference = AssertIsExactly<CIMSymbolReference>(restored.Data);
        AssertIsExactly<CIMPointSymbol>(restoredReference.Symbol);

        CIMPrimitiveOverride primitiveOverride = restoredReference.PrimitiveOverrides!.Single();
        Assert.AreEqual("$feature.COLOR", primitiveOverride.Expression);
        Assert.AreEqual("marker", primitiveOverride.PrimitiveName);
        Assert.AreEqual("Size", primitiveOverride.PropertyName);
        Assert.AreEqual(expressionInfo, primitiveOverride.ValueExpressionInfo);

        CIMScaleDependentSizeVariation sizeVariation = restoredReference.ScaleDependentSizeVariation!.Single();
        Assert.AreEqual(1000, sizeVariation.Scale);
        Assert.AreEqual(12, sizeVariation.Size);
    }

    [TestMethod]
    public void EveryConcreteRendererDiscriminatorResolvesToItsOwnClass()
    {
        AssertEveryDiscriminatorResolves<Renderer>(renderer => renderer.Type);
    }

    [TestMethod]
    public void EveryConcreteLayerDiscriminatorResolvesToItsOwnClass()
    {
        AssertEveryDiscriminatorResolves<Layer>(layer => layer.Type);
    }

    [TestMethod]
    public void EveryConcreteSymbolDiscriminatorResolvesToItsOwnClass()
    {
        AssertEveryDiscriminatorResolves<Symbol>(symbol => symbol.Type);
    }

    [TestMethod]
    public void EveryConcreteWidgetDiscriminatorResolvesToItsOwnClass()
    {
        AssertEveryDiscriminatorResolves<Widget>(widget => widget.Type);
    }

    /// <summary>
    ///     Builds every concrete subclass of <typeparamref name="TBase" />, reads its discriminator, and
    ///     deserializes <c>{"type": discriminator}</c> through the base type's converter. A class without its own
    ///     converter arm comes back as a different type (or null), which is the failure this guards against.
    ///     Discriminators that several classes share (such as <c>list-item-panel</c>) cannot pick one class, so they
    ///     only need to resolve to one of the sharing classes. A class with JSON-required members (such as
    ///     <c>GraphicsLegendWidget</c>) rejects the bare payload, but the exception names the class the arm routed
    ///     to, which is what this check is about.
    /// </summary>
    private static void AssertEveryDiscriminatorResolves<TBase>(Func<TBase, object> getDiscriminator)
        where TBase : class
    {
        List<(Type Type, string Wire)> cases = GeoBlazorMetaData.GeoblazorTypes
            .Where(t => t.IsSubclassOf(typeof(TBase)) && !t.IsAbstract && !t.IsGenericTypeDefinition
                && t.GetConstructor(Type.EmptyTypes) is not null)
            .Select(t => (t, JsonSerializer.Serialize(getDiscriminator((TBase)Activator.CreateInstance(t)!))))
            .ToList();

        Assert.IsNotEmpty(cases);

        List<string> failures = [];

        foreach ((Type type, string wire) in cases)
        {
            HashSet<Type> sharing = cases.Where(c => c.Wire == wire).Select(c => c.Type).ToHashSet();
            string resolved;

            try
            {
                TBase? result = JsonSerializer.Deserialize<TBase>($$"""{"type":{{wire}}}""",
                    GeoBlazorSerialization.JsonSerializerOptions);

                if (result is not null && sharing.Contains(result.GetType())) continue;

                resolved = result?.GetType().Name ?? "null";
            }
            catch (JsonException ex) when (ex.Message.Contains($"'{type.FullName}'")
                && ex.Message.Contains("missing required properties"))
            {
                continue;
            }

            failures.Add($"{type.Name} ({wire}) -> {resolved}");
        }

        Assert.IsEmpty(failures, string.Join(Environment.NewLine, failures));
    }

    private static T AssertIsExactly<T>(object? value)
    {
        Assert.IsNotNull(value);
        Assert.AreEqual(typeof(T), value.GetType());

        return (T)value;
    }
}
