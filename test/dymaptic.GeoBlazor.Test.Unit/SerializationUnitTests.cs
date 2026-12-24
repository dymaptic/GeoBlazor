using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Layers;
using dymaptic.GeoBlazor.Components.Popups;
using dymaptic.GeoBlazor.Components.Renderers;
using dymaptic.GeoBlazor.Components.Symbols;
using dymaptic.GeoBlazor.Components.Widgets;
using dymaptic.GeoBlazor.Enums;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Results;
using dymaptic.GeoBlazor.Serialization;
using ProtoBuf;
using System.Collections;
using System.Collections.Concurrent;
using System.Collections.Immutable;
using System.Diagnostics;
using System.Reflection;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Point = dymaptic.GeoBlazor.Components.Geometries.Point;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class SerializationUnitTests
{
    [TestMethod]
    public void SerializeGraphicToJson()
    {
        var graphic = new Graphic(new Point((_random.NextDouble() * 10) + 11.0,
                (_random.NextDouble() * 10) + 50.0),
            new SimpleMarkerSymbol(new Outline(new MapColor("green")), new MapColor("red"), 10),
            new PopupTemplate("Test", [new TextContent("Test Content<br/>{testString}<br/>{testNumber}")], ["*"]),
            new AttributesDictionary(
                new Dictionary<string, object?> { { "testString", "test" }, { "testNumber", 123 } }));
        var sw = Stopwatch.StartNew();
        var json = JsonSerializer.Serialize(graphic.ToSerializationRecord());
        var data = Encoding.UTF8.GetBytes(json);
        sw.Stop();
        Console.WriteLine($"SerializeGraphicToJson: {sw.ElapsedMilliseconds}ms");
        Console.WriteLine($"Size: {data.Length} bytes");
    }

    /// <summary>
    ///     A popup content list resolves each element to its own concrete arm. The elements are union-typed
    ///     (`IReadOnlyList<Content>`), so `MultiTypeConverter&lt;Content&gt;` selects per element; when that
    ///     selection breaks, every element comes back as the same arm (observed in the browser suite as
    ///     `[AttachmentsContent, AttachmentsContent]` where the generator had suggested fields then attachments).
    /// </summary>
    [TestMethod]
    public void PopupContentElementsResolveByTheirDiscriminator()
    {
        const string discriminatedJson = """
            [
                { "type": "fields", "fieldInfos": [{ "fieldName": "NAME", "label": "Name" }] },
                { "type": "attachments", "displayType": "list" }
            ]
            """;

        List<Content>? discriminated = JsonSerializer.Deserialize<List<Content>>(discriminatedJson);

        Assert.IsNotNull(discriminated);
        Assert.IsInstanceOfType<FieldsContent>(discriminated[0]);
        Assert.IsInstanceOfType<AttachmentsContent>(discriminated[1]);

        // ArcGIS's suggested popup content carries no `type`, so the property-shape fallback has to pick the
        // arm whose members the payload actually has.
        const string shapeOnlyJson = """[{ "fieldInfos": [{ "fieldName": "NAME", "label": "Name" }] }]""";

        List<Content>? shapeOnly = JsonSerializer.Deserialize<List<Content>>(shapeOnlyJson);

        Assert.IsNotNull(shapeOnly);
        Assert.IsInstanceOfType<FieldsContent>(shapeOnly[0]);

        // The path the interop actually uses: the array arrives as the PopupTemplateContent union, whose
        // collection arm is filled by UnionConverter's own array handling rather than by the element
        // converter, so each element is resolved here too.
        IReadOnlyList<Content>? union = JsonSerializer.Deserialize<PopupTemplateContent>(discriminatedJson)
            ?.PopupTemplateContentContentCollection;

        Assert.IsNotNull(union);
        Assert.IsInstanceOfType<FieldsContent>(union[0]);
        Assert.IsInstanceOfType<AttachmentsContent>(union[1]);

        // The discriminator alone has to decide. `{"type":"fields"}` carries no other property a candidate
        // could match, so every candidate scores the same and a broken discriminator shows up here as the wrong
        // arm rather than as a missing one (observed as `[AttachmentsContent, AttachmentsContent]`).
        const string typeOnlyJson = """[{ "type": "fields" }, { "type": "attachments" }]""";

        IReadOnlyList<Content>? typeOnly = JsonSerializer.Deserialize<PopupTemplateContent>(typeOnlyJson)
            ?.PopupTemplateContentContentCollection;

        Assert.IsNotNull(typeOnly);
        Assert.IsInstanceOfType<FieldsContent>(typeOnly[0]);
        Assert.IsInstanceOfType<AttachmentsContent>(typeOnly[1]);
    }

    [TestMethod]
    public void RoundTripSerializeGraphicToJson()
    {
        var graphic = new Graphic(new Point((_random.NextDouble() * 10) + 11.0,
                (_random.Next() * 10) + 50.0),
            new SimpleMarkerSymbol(new Outline(new MapColor("green")), new MapColor("red"), 10),
            new PopupTemplate("Test",
                [new TextContent("Test Content<br/>{testString}<br/>{testNumber}")],
                ["*"]),
            new AttributesDictionary(
                new Dictionary<string, object?> { { "testString", "test" }, { "testNumber", 123 } }));

        JsonSerializerOptions options = new()
        {
            ReferenceHandler = ReferenceHandler.Preserve,
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true
        };
        var json = JsonSerializer.Serialize(graphic, options);
        var deserialized = JsonSerializer.Deserialize<Graphic>(json, options)!;
        var graphicPoint = graphic.Geometry as Point;
        var deserializedPoint = deserialized.Geometry as Point;
        Assert.IsNotNull(graphicPoint);
        Assert.IsNotNull(deserializedPoint);
        Assert.AreEqual(graphicPoint.Latitude, deserializedPoint.Latitude);
        Assert.AreEqual(graphicPoint.Longitude, deserializedPoint.Longitude);
        var graphicSymbol = deserialized.Symbol as SimpleMarkerSymbol;
        var deserializedSymbol = deserialized.Symbol as SimpleMarkerSymbol;
        Assert.IsNotNull(graphicSymbol);
        Assert.IsNotNull(deserializedSymbol);

        Assert.AreEqual(graphicSymbol.Color, deserializedSymbol.Color,
            $"Color {graphicSymbol.Color} does not match {deserializedSymbol.Color}");

        Assert.AreEqual(graphicSymbol.Outline!.Color, deserializedSymbol.Outline!.Color,
            $"Color {graphicSymbol.Outline} does not match {deserializedSymbol.Outline}");
        Assert.AreEqual(graphicSymbol.Size, deserializedSymbol.Size);
        Assert.AreEqual(graphic.PopupTemplate!.Title!.Text, deserialized.PopupTemplate!.Title!.Text);
        Assert.AreEqual(graphic.Attributes.Count, deserialized.Attributes.Count);
        Assert.AreEqual(graphic.Attributes["testString"], deserialized.Attributes["testString"]);
        Assert.AreEqual(graphic.Attributes["testNumber"], deserialized.Attributes["testNumber"]);
    }

    [TestMethod]
    public void SerializeToProtobuf()
    {
        var graphic = new Graphic(new Point((_random.NextDouble() * 10) + 11.0,
                (_random.NextDouble() * 10) + 50.0),
            new SimpleMarkerSymbol(new Outline(new MapColor("green")), new MapColor("red"), 10),
            new PopupTemplate("Test", [new TextContent("Test Content<br/>{testString}<br/>{testNumber}")], ["*"]),
            new AttributesDictionary(
                new Dictionary<string, object?> { { "testString", "test" }, { "testNumber", 123 } }));
        var sw = Stopwatch.StartNew();
        GraphicCollectionSerializationRecord collection = new([graphic.ToSerializationRecord()]);
        using MemoryStream ms = new();
        Serializer.Serialize(ms, collection);
        var data = ms.ToArray();
        sw.Stop();
        Console.WriteLine($"SerializeGraphicToJson: {sw.ElapsedMilliseconds}ms");
        Console.WriteLine($"Size: {data.Length} bytes");
    }

    [TestMethod]
    public void RoundTripSerializeToProtobuf()
    {
        var graphic = new Graphic(new Point((_random.NextDouble() * 10) + 11.0,
                (_random.NextDouble() * 10) + 50.0),
            new SimpleMarkerSymbol(new Outline(new MapColor("green")), new MapColor("red"), 10),
            new PopupTemplate("Test", [new TextContent("Test Content<br/>{testString}<br/>{testNumber}")], ["*"]),
            new AttributesDictionary(
                new Dictionary<string, object?> { { "testString", "test" }, { "testNumber", 123 } }));
        GraphicCollectionSerializationRecord collection = new([graphic.ToSerializationRecord()]);
        using MemoryStream ms = new();
        Serializer.Serialize(ms, collection);
        byte[] data = ms.ToArray();

        GraphicCollectionSerializationRecord deserializedCollection =
            Serializer.Deserialize<GraphicCollectionSerializationRecord>((ReadOnlyMemory<byte>)data);
        Graphic? deserialized = deserializedCollection.Items![0].FromSerializationRecord() as Graphic;
        Assert.AreEqual(((Point)graphic.Geometry!).Latitude, ((Point)deserialized!.Geometry!).Latitude);
        Assert.AreEqual(((Point)graphic.Geometry!).Longitude, ((Point)deserialized.Geometry!).Longitude);
        Assert.AreEqual(((SimpleMarkerSymbol)graphic.Symbol!).Color, ((SimpleMarkerSymbol)deserialized.Symbol!).Color);

        Assert.AreEqual(((SimpleMarkerSymbol)graphic.Symbol!).Outline!.Color,
            ((SimpleMarkerSymbol)deserialized.Symbol!).Outline!.Color);
        Assert.AreEqual(((SimpleMarkerSymbol)graphic.Symbol!).Size, ((SimpleMarkerSymbol)deserialized.Symbol!).Size);
        // PopupTemplateTitle is a MapComponent-derived class with reference equality, so compare the part
        // the round trip is meant to preserve, as the symbol assertions above compare Color and Size.
        Assert.AreEqual(graphic.PopupTemplate!.Title!.Text, deserialized.PopupTemplate!.Title!.Text);
        Assert.AreEqual(graphic.Attributes.Count, deserialized.Attributes.Count);
        Assert.AreEqual(graphic.Attributes["testString"], deserialized.Attributes["testString"]);
        Assert.AreEqual(graphic.Attributes["testNumber"], deserialized.Attributes["testNumber"]);
    }

    [TestMethod]
    public void RoundTripMapColorCollectionPreservesItems()
    {
        MapColorCollectionSerializationRecord collection = new(
            [new MapColorSerializationRecord(null, "red")]);

        using MemoryStream stream = new();
        Serializer.Serialize(stream, collection);

        MapColorCollectionSerializationRecord deserialized =
            Serializer.Deserialize<MapColorCollectionSerializationRecord>(stream.ToArray().AsMemory());

        Assert.IsNotNull(deserialized.Items);
        Assert.HasCount(1, deserialized.Items);
        Assert.AreEqual("red", deserialized.Items[0].HexOrNameValue);
    }

    [TestMethod]
    public void RoundTripImageDataCollectionPreservesItems()
    {
        ImageDataCollectionSerializationRecord collection = new(
            [new ImageDataSerializationRecord([1, 2, 3], "RGBA", 1, 1)]);

        using MemoryStream stream = new();
        Serializer.Serialize(stream, collection);

        ImageDataCollectionSerializationRecord deserialized =
            Serializer.Deserialize<ImageDataCollectionSerializationRecord>(stream.ToArray().AsMemory());

        Assert.IsNotNull(deserialized.Items);
        Assert.HasCount(1, deserialized.Items);
        CollectionAssert.AreEqual(new byte[] { 1, 2, 3 }, deserialized.Items[0].Data);
    }

    [TestMethod]
    public void DeserializeMeshCollectionRecordsCanActivate()
    {
        Assert.IsNotNull(
            Serializer.Deserialize<MeshComponentCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(
            Serializer.Deserialize<MeshComponentMaterialCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(Serializer.Deserialize<MeshTextureCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(
            Serializer.Deserialize<MeshTextureTransformCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(Serializer.Deserialize<MeshTransformCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(
            Serializer.Deserialize<MeshVertexAttributesCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
        Assert.IsNotNull(
            Serializer.Deserialize<MeshVertexSpaceCollectionSerializationRecord>(ReadOnlyMemory<byte>.Empty));
    }

    [TestMethod]
    public void RoundTripHitTestResultPreservesGraphicHit()
    {
        // Regression: GraphicHit (and RouteHit) must be IViewHit so that
        // HitTestResultSerializationRecord.FromSerializationRecord()'s OfType<IViewHit>() filter keeps them.
        // When only MediaHit implemented IViewHit, graphic hits were silently dropped, leaving Results empty
        // and causing "Sequence contains no elements" on result.Results.First() in the HitTest AttributesTests.
        Guid layerId = Guid.NewGuid();
        Guid testGuid = Guid.NewGuid();
        var graphic = new Graphic(new Point(0, 0),
            attributes: new AttributesDictionary(
                new Dictionary<string, object?> { { "GUID_ID", testGuid } }));
        var graphicHit = new GraphicHit(graphic, layerId, new Point(0, 0));
        var hitResult = new HitTestResult(new ScreenPoint(0, 0), [graphicHit]);

        using MemoryStream ms = new();
        Serializer.Serialize(ms, hitResult.ToProtobuf());
        byte[] data = ms.ToArray();

        HitTestResultSerializationRecord deserializedRecord =
            Serializer.Deserialize<HitTestResultSerializationRecord>((ReadOnlyMemory<byte>)data);
        var deserialized = deserializedRecord.FromSerializationRecord() as HitTestResult;

        Assert.IsNotNull(deserialized);
        Assert.HasCount(1, deserialized.Results, "HitTestResult.Results should contain the round-tripped GraphicHit.");
        var hit = deserialized.Results.First() as GraphicHit;
        Assert.IsNotNull(hit);
        Assert.AreEqual(layerId, hit.LayerId);
        Assert.AreEqual(testGuid, hit.Graphic.Attributes["GUID_ID"]);
    }

    /// <summary>
    ///     A route hit's network feature must survive the protobuf round trip. Every network feature record was an
    ///     <see cref="INetworkFeature" /> but none was an <see cref="IMapViewRouteHitNetworkFeature" />, the type
    ///     <see cref="RouteHit.NetworkFeature" /> holds, so the hit came back with a null feature.
    /// </summary>
    [TestMethod]
    public void RoundTripRouteHitPreservesNetworkFeature()
    {
        Guid layerId = Guid.NewGuid();
        var routeHit = new RouteHit(new Point(1, 2), new Stop(), layerId);

        using MemoryStream ms = new();
        Serializer.Serialize(ms, routeHit.ToProtobuf());

        ViewHitSerializationRecord deserializedRecord =
            Serializer.Deserialize<ViewHitSerializationRecord>((ReadOnlyMemory<byte>)ms.ToArray());
        var deserialized = deserializedRecord.FromSerializationRecord() as RouteHit;

        Assert.IsNotNull(deserialized);
        Assert.AreEqual(layerId, deserialized.LayerId);
        Assert.IsNotNull(deserialized.NetworkFeature, "RouteHit.NetworkFeature read back as null.");
        Assert.IsInstanceOfType<Stop>(deserialized.NetworkFeature);
    }

    /// <summary>
    ///     ArcGIS's <c>ImageryLayer.renderer</c> accepts seven renderer types, discriminated by <c>type</c>. Only
    ///     <c>raster-stretch</c> and <c>unique-value</c> had a C# class that implemented
    ///     <see cref="IImageryRenderer" />, so the other five came back as null.
    /// </summary>
    [TestMethod]
    [DataRow("raster-stretch", typeof(RasterStretchRenderer))]
    [DataRow("unique-value", typeof(UniqueValueRenderer))]
    [DataRow("class-breaks", typeof(ClassBreaksRenderer))]
    [DataRow("flow", typeof(FlowRenderer))]
    [DataRow("raster-colormap", typeof(RasterColormapRenderer))]
    [DataRow("raster-shaded-relief", typeof(RasterShadedReliefRenderer))]
    [DataRow("vector-field", typeof(VectorFieldRenderer))]
    public void ImageryRendererResolvesByItsDiscriminator(string discriminator, Type expectedType)
    {
        string json = $$"""{ "type": "{{discriminator}}" }""";

        IImageryRenderer? renderer = JsonSerializer.Deserialize<IImageryRenderer>(json);

        Assert.IsNotNull(renderer, $"'{discriminator}' read back as null.");
        Assert.IsInstanceOfType(renderer, expectedType);
    }

    /// <summary>
    ///     ScreenPoint (a view coordinate) and SourcePoint (a pixel in a georeferenced image) have the same shape but
    ///     not the same coordinate space. Each must serialize to its own record and message, or a protobuf round trip
    ///     cannot tell them apart. ScreenPoint used to borrow SourcePoint's record.
    /// </summary>
    [TestMethod]
    public void ScreenPointAndSourcePointRoundTripThroughDistinctRecords()
    {
        MapComponentSerializationRecord screenRecord = new ScreenPoint(1, 2).ToProtobuf();
        MapComponentSerializationRecord sourceRecord = new SourcePoint(3, 4).ToProtobuf();

        Assert.AreNotEqual(sourceRecord.GetType(), screenRecord.GetType(),
            "ScreenPoint and SourcePoint must not share a serialization record.");
        Assert.AreNotEqual(sourceRecord.GetType().GetCustomAttribute<ProtoContractAttribute>()!.Name,
            screenRecord.GetType().GetCustomAttribute<ProtoContractAttribute>()!.Name,
            "ScreenPoint and SourcePoint must not share a protobuf message name.");

        var screenPoint = RoundTrip(screenRecord)!.FromSerializationRecord() as ScreenPoint;
        var sourcePoint = RoundTrip(sourceRecord)!.FromSerializationRecord() as SourcePoint;

        Assert.AreEqual(new ScreenPoint(1, 2), screenPoint);
        Assert.AreEqual(new SourcePoint(3, 4), sourcePoint);
    }

    private static MapComponentSerializationRecord? RoundTrip(MapComponentSerializationRecord record)
    {
        using MemoryStream ms = new();
        Serializer.NonGeneric.Serialize(ms, record);
        ms.Position = 0;

        return Serializer.NonGeneric.Deserialize(record.GetType(), ms) as MapComponentSerializationRecord;
    }

    [TestMethod]
    public void DeserializePortal()
    {
        var portalJson = File.ReadAllText("Portal.json");
        var portal = JsonSerializer.Deserialize<Portal>(portalJson)!;
        Assert.IsNotNull(portal);
    }

    // These deserialize with GeoBlazor's options, as the instantiated-component path does. With the default,
    // case-sensitive options "rotatorPanels" never binds to RotatorPanels, so the tests passed without the converter.
    [TestMethod]
    public void DeserializePortalWithInvalidRotatorPanels()
    {
        var invalidJson =
            """
            {
                "rotatorPanels": {
                  "id": "this is one object not an array"
                }
            }
            """;
        var portal = JsonSerializer.Deserialize<Portal>(invalidJson, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.IsNotNull(portal);
        Assert.IsNull(portal.RotatorPanels);
    }

    [TestMethod]
    public void DeserializePortalWithEmptyRotatorPanels()
    {
        var json =
            """
            {
                "rotatorPanels": []
            }
            """;
        var portal = JsonSerializer.Deserialize<Portal>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.IsNotNull(portal);
        Assert.IsEmpty(portal.RotatorPanels!);
    }

    [TestMethod]
    public void DeserializePortalWithEmptyStringAsRotatorPanels()
    {
        var invalidJson =
            """
            {
                "rotatorPanels": ""
            }
            """;
        var portal = JsonSerializer.Deserialize<Portal>(invalidJson, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.IsNotNull(portal);
        Assert.IsNull(portal.RotatorPanels);
    }

    [TestMethod]
    public void DeserializePortalWithRotatorPanels()
    {
        var json =
            """
            {
                "rotatorPanels": [{ "id": "banner-1", "innerHTML": "<p>Welcome</p>" }]
            }
            """;
        var portal = JsonSerializer.Deserialize<Portal>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.AreEqual("banner-1", portal.RotatorPanels!.Single().Id);
        Assert.AreEqual("<p>Welcome</p>", portal.RotatorPanels!.Single().InnerHTML);
    }

    // The path the sample app logged: a layer whose portal item's portal sends rotatorPanels as something other than
    // an array lost every value of the instantiated layer.
    [TestMethod]
    public void DeserializeFeatureLayerWhosePortalHasInvalidRotatorPanels()
    {
        var json =
            """
            {
                "title": "Schools",
                "portalItem": { "portal": { "url": "https://www.arcgis.com", "rotatorPanels": { "id": "x" } } }
            }
            """;
        var layer = JsonSerializer.Deserialize<FeatureLayer>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.AreEqual("Schools", layer.Title);
        Assert.AreEqual("https://www.arcgis.com", layer.PortalItem!.Portal!.Url);
    }

    [TestMethod]
    [DataRow("\"classic\"", LegendStyleType.Classic, null)]
    [DataRow("\"card\"", LegendStyleType.Card, null)]
    [DataRow("{ \"type\": \"card\", \"layout\": \"side-by-side\" }", LegendStyleType.Card,
        LegendStyleLayout.SideBySide)]
    public void DeserializeLegendWidgetLegendStyle(string legendStyleJson, LegendStyleType expectedType,
        LegendStyleLayout? expectedLayout)
    {
        var json = $"{{ \"headingLevel\": 3, \"legendStyle\": {legendStyleJson} }}";
        var legend = JsonSerializer.Deserialize<LegendWidget>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.AreEqual(expectedType, legend.LegendStyle!.Type);
        Assert.AreEqual(expectedLayout, legend.LegendStyle.Layout);
        Assert.IsNotNull(legend.HeadingLevel);
    }

    [TestMethod]
    public void LegendStyleRoundTripsAsAnObject()
    {
        LegendStyle legendStyle = new(LegendStyleType.Card, LegendStyleLayout.Stack);
        string json = JsonSerializer.Serialize(legendStyle, GeoBlazorSerialization.JsonSerializerOptions);
        StringAssert.Contains(json, "\"type\":\"card\"");
        StringAssert.Contains(json, "\"layout\":\"stack\"");

        var roundTripped = JsonSerializer.Deserialize<LegendStyle>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.AreEqual(legendStyle.Id, roundTripped.Id);
        Assert.AreEqual(LegendStyleType.Card, roundTripped.Type);
        Assert.AreEqual(LegendStyleLayout.Stack, roundTripped.Layout);
    }

    // ArcGIS reports viewModel.allowedFormats and allowedLayouts as "all" unless they are restricted.
    [TestMethod]
    public void DeserializePrintWidgetWithAllFormatsAndLayouts()
    {
        var json =
            """
            {
                "allowedFormats": "all",
                "allowedLayouts": "all",
                "viewModel": { "allowedFormats": "all", "allowedLayouts": "all" }
            }
            """;
        var print = JsonSerializer.Deserialize<PrintWidget>(json, GeoBlazorSerialization.JsonSerializerOptions)!;
        CollectionAssert.AreEqual(new[] { PrintFormat.All }, print.AllowedFormats!.ToArray());
        CollectionAssert.AreEqual(new[] { PrintLayout.All }, print.AllowedLayouts!.ToArray());
        CollectionAssert.AreEqual(new[] { PrintFormat.All }, print.ViewModel!.AllowedFormats!.ToArray());
        CollectionAssert.AreEqual(new[] { PrintLayout.All }, print.ViewModel!.AllowedLayouts!.ToArray());
    }

    [TestMethod]
    public void DeserializePrintFormatsReturnedByAGetter()
    {
        var formats = JsonSerializer.Deserialize<IReadOnlyList<PrintFormat>>("[\"png32\", \"pdf\"]",
            GeoBlazorSerialization.JsonSerializerOptions)!;
        CollectionAssert.AreEqual(new[] { PrintFormat.Png32, PrintFormat.Pdf }, formats.ToArray());
    }

    [TestMethod]
    public void DeserializeWFSCapabilities()
    {
        var json = File.ReadAllText("WFSCapabilities.json");

        var capabilities = JsonSerializer.Deserialize<WFSCapabilities>(json,
            GeoBlazorSerialization.JsonSerializerOptions)!;
        Assert.IsNotNull(capabilities.FeatureTypes);
        Assert.IsNotEmpty(capabilities.FeatureTypes);
    }

    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_UsesPropertyFallbackWhenGeneratedRecordsAreEmpty()
    {
        SerializableMethodRecord record = GetMethodRecord<int>(GeoBlazorSerialization.GET_PROPERTY,
            "EmptyGeneratedRecords", false, ["opacity"]);

        Assert.AreEqual("getProperty", record.MethodName);
        Assert.HasCount(1, record.Parameters);
        Assert.AreEqual(typeof(string), record.Parameters[0].Type);
        Assert.IsNotNull(record.ReturnValue);
        Assert.AreEqual(typeof(int), record.ReturnValue.Type);
    }

    /// <summary>
    ///     A method whose generated record set is empty, on a class name that resolves to no GeoBlazor type, is
    ///     the shape a syntax-only generator leaves behind when it skips a shape it cannot infer. The lookup must
    ///     fall through to the inference path and hand back a usable record instead of throwing out of the
    ///     reflection probe.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_FallsThroughToInferenceWhenTheRecordSetIsEmptyAndTheClassIsUnresolvable()
    {
        SerializableMethodRecord record = GetMethodRecord<string>("NoGeneratedRecordMethod",
            "UnresolvableGeneratedClass", false, ["value"]);

        Assert.AreEqual("noGeneratedRecordMethod", record.MethodName);
        Assert.HasCount(1, record.Parameters);
        Assert.AreEqual(typeof(string), record.Parameters[0].Type);
        Assert.IsNotNull(record.ReturnValue);
        Assert.AreEqual(typeof(string), record.ReturnValue.Type);
    }

    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_UsesLowerCamelSetPropertyFallbackWhenGeneratedRecordsAreEmpty()
    {
        SerializableMethodRecord record = GetMethodRecord<object?>(GeoBlazorSerialization.SET_PROPERTY,
            "EmptyGeneratedSetRecords", true, ["opacity", 0.5]);

        Assert.AreEqual("setProperty", record.MethodName);
        Assert.HasCount(2, record.Parameters);
        Assert.AreEqual(typeof(string), record.Parameters[0].Type);
        Assert.AreEqual(typeof(object), record.Parameters[1].Type);
    }

    /// <summary>
    ///     Locks the marshaling contract of one parameter: a JavaScript type key followed by the value beside it.
    ///     The lookup flattens a struct rather than a two-element array per parameter, so this pins the pairs the
    ///     JavaScript side still receives.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GenerateSerializedParametersFlattensEveryParameterToAKeyAndAValue()
    {
        SerializableMethodRecord methodRecord = new("setProperty",
        [
            new SerializableParameterRecord(typeof(string), true, null, false),
            new SerializableParameterRecord(typeof(string), true, null, false),
            new SerializableParameterRecord(typeof(AlphaMode), false, null, false)
        ], null);

        List<object?> serialized = GenerateSerializedParameters(methodRecord, ["opacity", null, AlphaMode.Opaque]);

        Assert.HasCount(6, serialized);
        Assert.AreEqual("String", serialized[0]);
        Assert.AreEqual("opacity", serialized[1]);
        Assert.AreEqual("null", serialized[2]);
        Assert.IsNull(serialized[3]);
        Assert.AreEqual("String", serialized[4]);
        Assert.AreEqual("\"opaque\"", serialized[5]);
    }

    /// <summary>
    ///     A protobuf parameter and a protobuf collection parameter each cross under their contract name, which
    ///     is the map read the marshaller now makes once per parameter.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GenerateSerializedParametersSendsProtobufParametersUnderTheirContractName()
    {
        Dictionary<Type, Type> originalContractTypes = JsSyncManager.ProtoContractTypes;

        try
        {
            JsSyncManager.ProtoContractTypes = new Dictionary<Type, Type>
            {
                [typeof(MapColor)] = typeof(MapColorSerializationRecord)
            };

            var singleRecord = new SerializableMethodRecord("setProperty",
                [new SerializableParameterRecord(typeof(MapColor), false, null, false)], null);

            List<object?> single = GenerateSerializedParameters(singleRecord, [new MapColor("red")]);

            Assert.HasCount(2, single);
            Assert.AreEqual("MapColor", single[0]);
            Assert.IsNotNull(single[1]);

            var collectionRecord = new SerializableMethodRecord("setProperty",
                [new SerializableParameterRecord(typeof(List<MapColor>), false, typeof(MapColor), false)], null);

            List<object?> collection = GenerateSerializedParameters(collectionRecord,
                [new List<MapColor> { new("red") }]);

            Assert.HasCount(2, collection);
            Assert.AreEqual("MapColorCollection", collection[0]);
            Assert.IsNotNull(collection[1]);
        }
        finally
        {
            JsSyncManager.ProtoContractTypes = originalContractTypes;
        }
    }

    /// <summary>
    ///     ScreenPoint arguments must use the generated protobuf registration. Sending JSON bytes under the
    ///     ScreenPoint key makes the JavaScript protobuf decoder interpret the JSON as corrupt protobuf data.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GenerateSerializedParametersSerializesScreenPointAsProtobuf()
    {
        Dictionary<Type, Type> originalContractTypes = JsSyncManager.ProtoContractTypes;

        try
        {
            JsSyncManager.ProtoContractTypes = GeoBlazorSerializationData.ProtoContractTypes;
            var methodRecord = new SerializableMethodRecord("hitTest",
                [new SerializableParameterRecord(typeof(ScreenPoint), false, null, false)], null);

            List<object?> serialized = GenerateSerializedParameters(methodRecord, [new ScreenPoint(12.5, 34.75)]);

            Assert.HasCount(2, serialized);
            Assert.AreEqual("ScreenPoint", serialized[0]);
            Assert.IsInstanceOfType<byte[]>(serialized[1],
                "ScreenPoint must cross the JavaScript boundary as protobuf binary, not JSON.");

            ScreenPointSerializationRecord record =
                Serializer.Deserialize<ScreenPointSerializationRecord>((ReadOnlyMemory<byte>)(byte[])serialized[1]!);

            Assert.AreEqual(12.5, record.X);
            Assert.AreEqual(34.75, record.Y);
        }
        finally
        {
            JsSyncManager.ProtoContractTypes = originalContractTypes;
        }
    }

    /// <summary>
    ///     A protobuf parameter crosses under its <see cref="ProtoContractAttribute" /> name, not its CLR type name.
    ///     The lookup reaches that name through one dictionary read instead of a scan over every registered key.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GetKeyUsesTheProtoContractNameForARegisteredType()
    {
        MethodInfo getKey = typeof(JsSyncManager).GetMethod("GetKey", BindingFlags.NonPublic | BindingFlags.Static)!;
        Dictionary<Type, Type> originalContractTypes = JsSyncManager.ProtoContractTypes;

        try
        {
            // MapColor has no protobuf record of its own, so it is mapped here onto a record whose contract name
            // differs from the CLR type name, which is the case the contract name exists for.
            JsSyncManager.ProtoContractTypes = new Dictionary<Type, Type>
            {
                [typeof(MapColor)] = typeof(MapComponentSerializationRecord)
            };

            Assert.AreEqual("MapComponent", getKey.Invoke(null, [typeof(MapColor)]));
            Assert.AreEqual("Graphic", getKey.Invoke(null, [typeof(Graphic)]));
        }
        finally
        {
            JsSyncManager.ProtoContractTypes = originalContractTypes;
        }
    }

    /// <summary>
    ///     A stored record is returned as it was published, without a second pass over the stored set and without
    ///     re-deriving a record from the argument values.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_ReturnsTheStoredRecordForAMatchingShape()
    {
        const string className = "StoredGeneratedRecords";

        var storedRecord = new SerializableMethodRecord("queryFeatures",
            [new SerializableParameterRecord(typeof(string), true, null, false)],
            new SerializableParameterRecord(typeof(int), false, null, false));

        PublishGeneratedRecords(className, storedRecord);

        SerializableMethodRecord record = GetMethodRecord<int>("QueryFeatures", className, false, ["where"]);

        Assert.AreSame(storedRecord, record);
    }

    /// <summary>
    ///     Two stored records share a name and an arity but not a parameter shape, which is the overload pair a
    ///     single-pass scan has to keep looking through. The record whose parameter types fit the values actually
    ///     passed is the one that binds.
    /// </summary>
    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_BindsTheStoredOverloadWhoseParameterTypesFit()
    {
        const string className = "OverloadedGeneratedRecords";

        var scalarRecord = new SerializableMethodRecord("buffer",
            [new SerializableParameterRecord(typeof(Point), false, null, false)],
            new SerializableParameterRecord(typeof(Point), false, null, false));

        var collectionRecord = new SerializableMethodRecord("buffer",
            [new SerializableParameterRecord(typeof(IEnumerable<Point>), false, typeof(Point), false)],
            new SerializableParameterRecord(typeof(Point[]), false, typeof(Point), false));

        PublishGeneratedRecords(className, scalarRecord, collectionRecord);

        SerializableMethodRecord scalarCall = GetMethodRecord<Point>("Buffer", className, false, [new Point(1, 2)]);
        SerializableMethodRecord collectionCall = GetMethodRecord<Point[]>("Buffer", className, false,
            [new List<Point>()]);

        Assert.AreSame(scalarRecord, scalarCall);
        Assert.AreSame(collectionRecord, collectionCall);
    }

    [TestMethod]
    [DoNotParallelize]
    public void GetMethodRecord_ConcurrentPropertyFallbackPublishesOneRecord()
    {
        const string className = "ConcurrentEmptyGeneratedRecords";

        Parallel.For(0, 100, _ =>
            GetMethodRecord<int>(GeoBlazorSerialization.GET_PROPERTY, className, false, ["opacity"]));

        System.Reflection.FieldInfo cacheField = typeof(JsSyncManager).GetField("_serializableMethods",
            BindingFlags.NonPublic | BindingFlags.Static)!;
        object cache = cacheField.GetValue(null)!;
        object records = cache.GetType().GetProperty("Item")!.GetValue(cache, [className])!;

        Assert.HasCount(1, ((IEnumerable)records).Cast<object>());
    }

    private static SerializableMethodRecord GetMethodRecord<T>(string method, string className, bool returnsVoid,
        object?[] parameters)
    {
        System.Reflection.MethodInfo methodInfo = typeof(JsSyncManager).GetMethod("GetMethodRecord",
            BindingFlags.NonPublic | BindingFlags.Static)!;
        System.Reflection.MethodInfo genericMethod = methodInfo.MakeGenericMethod(typeof(T));

        return (SerializableMethodRecord)genericMethod.Invoke(null, [method, className, returnsVoid, parameters])!;
    }

    private static void PublishGeneratedRecords(string className, params SerializableMethodRecord[] records)
    {
        System.Reflection.FieldInfo cacheField = typeof(JsSyncManager).GetField("_serializableMethods",
            BindingFlags.NonPublic | BindingFlags.Static)!;
        var cache = (ConcurrentDictionary<string, ImmutableArray<SerializableMethodRecord>>)cacheField
            .GetValue(null)!;

        cache[className] = [.. records];
    }

    private static List<object?> GenerateSerializedParameters(SerializableMethodRecord methodRecord,
        object?[] parameters)
    {
        MethodInfo methodInfo = typeof(JsSyncManager).GetMethod("GenerateSerializedParameters",
            BindingFlags.NonPublic | BindingFlags.Static)!;
        Type scopeType = typeof(JsSyncManager).GetNestedType("AbortManagerScope", BindingFlags.NonPublic)!;
        object abortManagerScope = Activator.CreateInstance(scopeType, nonPublic: true)!;

        var invocation = (Task<List<object?>>)methodInfo.Invoke(null,
            [methodRecord, parameters, null!, abortManagerScope])!;

        return invocation.GetAwaiter().GetResult();
    }

    private readonly Random _random = new();
}
