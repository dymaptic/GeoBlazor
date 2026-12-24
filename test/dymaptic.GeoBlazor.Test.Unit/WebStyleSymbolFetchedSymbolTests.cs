using dymaptic.GeoBlazor.Components.Symbols;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <c>WebStyleSymbol.FetchSymbol</c> asks the ArcGIS SDK for the symbol a web style resolves to. For the
///     <c>cim</c> format that is a <see cref="CIMSymbol" />, which Core's symbol converter cannot read, so
///     <see cref="WebStyleSymbol.DeserializeFetchedSymbol" /> reads it directly. The CIM payload below was
///     captured from the browser test for the <c>school</c> symbol in <c>Esri2DPointSymbolsStyle</c>.
/// </summary>
[TestClass]
public sealed class WebStyleSymbolFetchedSymbolTests
{
    private const string FetchedCimSymbolJson = @"{""data"":{""symbol"":{""symbolLayers"":[{""anchorPoint"":{""x"":0,""y"":0},""frame"":{""xmax"":21,""xmin"":0,""ymax"":21,""ymin"":0},""markerGraphics"":[{""symbol"":{""symbolLayers"":[{""capStyle"":""Round"",""color"":[0,0,0,255],""enable"":true,""joinStyle"":""Round"",""lineStyle3D"":""Strip"",""miterLimit"":10,""type"":""CIMSolidStroke"",""width"":0},{""color"":[131,53,168,255],""enable"":true,""type"":""CIMSolidFill""}],""type"":""CIMPolygonSymbol""},""geometry"":{""rings"":[[[11,16],[11,14],[17,14],[17,4],[18,4],[18,3],[3,3],[3,4],[4,4],[4,14],[10,14],[10,19],[11,19],[14,17.5],[11,16]],[[13,12],[13,10],[16,10],[16,12],[13,12]],[[12,10],[12,12],[9,12],[9,10],[12,10]],[[8,10],[8,12],[5,12],[5,10],[8,10]],[[13,8],[13,6],[16,6],[16,8],[13,8]],[[12,6],[12,8],[9,8],[9,6],[12,6]],[[8,6],[8,8],[5,8],[5,6],[8,6]]]}}],""anchorPointUnits"":""Relative"",""billboardMode3D"":""FaceNearPlane"",""dominantSizeAxis3D"":""Y"",""enable"":true,""respectFrame"":true,""scaleSymbolsProportionally"":true,""size"":15.75,""type"":""CIMVectorMarker""},{""frame"":{""xmax"":5,""xmin"":-5,""ymax"":5,""ymin"":-5},""markerGraphics"":[{""symbol"":{""symbolLayers"":[{""capStyle"":""Round"",""color"":[167,169,172,255],""enable"":true,""joinStyle"":""Round"",""lineStyle3D"":""Strip"",""miterLimit"":10,""type"":""CIMSolidStroke"",""width"":0.5},{""color"":[255,255,255,255],""enable"":true,""type"":""CIMSolidFill""}],""type"":""CIMPolygonSymbol""},""geometry"":{""rings"":[[[0,5],[0.87,4.92],[1.71,4.7],[2.5,4.33],[3.21,3.83],[3.83,3.21],[4.33,2.5],[4.7,1.71],[4.92,0.87],[5,0],[4.92,-0.87],[4.7,-1.71],[4.33,-2.5],[3.83,-3.21],[3.21,-3.83],[2.5,-4.33],[1.71,-4.7],[0.87,-4.92],[0,-5],[-0.87,-4.92],[-1.71,-4.7],[-2.5,-4.33],[-3.21,-3.83],[-3.83,-3.21],[-4.33,-2.5],[-4.7,-1.71],[-4.92,-0.87],[-5,0],[-4.92,0.87],[-4.7,1.71],[-4.33,2.5],[-3.83,3.21],[-3.21,3.83],[-2.5,4.33],[-1.71,4.7],[-0.87,4.92],[0,5]]]}}],""anchorPointUnits"":""Relative"",""billboardMode3D"":""FaceNearPlane"",""colorLocked"":true,""dominantSizeAxis3D"":""Y"",""enable"":true,""respectFrame"":true,""scaleSymbolsProportionally"":true,""size"":18.5,""type"":""CIMVectorMarker""}],""angleAlignment"":""Display"",""haloSize"":1,""scaleX"":1,""type"":""CIMPointSymbol""}},""color"":[0,0,0,255],""type"":""cim""}";

    [TestMethod]
    public void CimPayloadBecomesCimSymbolWithItsPointSymbolLayers()
    {
        Symbol? symbol = WebStyleSymbol.DeserializeFetchedSymbol(Parse(FetchedCimSymbolJson));

        CIMSymbol cim = Assert.IsInstanceOfType<CIMSymbol>(symbol);
        Assert.IsNotNull(cim.Data, "The CIMSymbolReference was dropped.");
        CIMPointSymbol point = Assert.IsInstanceOfType<CIMPointSymbol>(cim.Data.Symbol);
        Assert.AreEqual(2, point.SymbolLayers?.Count, "Both vector marker layers must survive.");
        Assert.IsNotNull(cim.Color, "The CIMSymbol color was dropped.");
    }

    [TestMethod]
    public void NonCimPayloadStillGoesThroughCoreSymbolConverter()
    {
        Symbol? symbol = WebStyleSymbol.DeserializeFetchedSymbol(
            Parse("""{ "type": "simple-marker", "style": "circle", "size": 12 }"""));

        Assert.IsInstanceOfType<SimpleMarkerSymbol>(symbol);
    }

    [TestMethod]
    [DataRow(null)]
    [DataRow("null")]
    [DataRow("[]")]
    public void MissingOrNonObjectPayloadIsNull(string? json)
    {
        Assert.IsNull(WebStyleSymbol.DeserializeFetchedSymbol(json is null ? null : Parse(json)));
    }

    private static JsonElement Parse(string json)
    {
        using JsonDocument document = JsonDocument.Parse(json);

        return document.RootElement.Clone();
    }
}
