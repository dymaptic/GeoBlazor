using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Components.Views;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A generated <c>goToOverride</c> receiver reads an abstract <see cref="View" /> and an
///     <see cref="IGoToParameters" /> interface out of the callback composite. Both rely on the
///     <see cref="MultiTypeConverter{T}" /> attribute on the type, so the read must work with GeoBlazor's options
///     (what <see cref="CallbackArgumentExtensions.ReadCallbackMember{T}" /> uses) as it did with the options
///     Blazor's JS interop deserialized the two parameters with before they shared one envelope.
/// </summary>
[TestClass]
public sealed class GoToOverrideCallbackArgumentTests
{
    // the shape buildDotNetMapView and buildDotNetIGoToParameters produce, trimmed to representative members
    private const string CompositeJson =
        """
        {
          "view": {
            "id": "6f1b7e4e-5b9a-4c55-9d0a-7f2a1c3e9b10",
            "type": "2d",
            "zoom": 10,
            "scale": 577790.554289,
            "rotation": 0,
            "ready": true,
            "stationary": true,
            "width": 800,
            "height": 600,
            "spatialReference": { "wkid": 102100 },
            "center": { "type": "point", "x": -118.24, "y": 34.05, "spatialReference": { "wkid": 4326 } },
            "extent": {
              "type": "extent", "xmin": -13200000, "ymin": 4000000, "xmax": -13100000, "ymax": 4100000,
              "spatialReference": { "wkid": 102100 }
            }
          },
          "goToParameters": {
            "target": {
              "goToTargetGeometry": { "type": "point", "x": -118.24, "y": 34.05, "spatialReference": { "wkid": 4326 } }
            },
            "options": { "animate": true, "duration": 200 }
          }
        }
        """;

    // mirrors Microsoft.JSInterop.JSRuntime's default options, minus its interop-reference converters
    private static readonly JsonSerializerOptions BlazorInteropOptions = new()
    {
        MaxDepth = 32,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    [TestMethod]
    public async Task TheViewAndGoToParametersReadOutOfTheCompositeEnvelope()
    {
        JsEventArgument argument = new(CompositeJson, null);
        JsonElement arguments = await argument.ReadValueAsync<JsonElement>();

        View? view = arguments.ReadCallbackMember<View>("view");
        IGoToParameters? goToParameters = arguments.ReadCallbackMember<IGoToParameters>("goToParameters");

        AssertViewAndParameters(view, goToParameters);
    }

    [TestMethod]
    public void TheViewAndGoToParametersReadAsSeparateInteropArguments()
    {
        // the pre-envelope path: each parameter deserialized on its own by Blazor's interop options
        using JsonDocument document = JsonDocument.Parse(CompositeJson);

        View? view = document.RootElement.GetProperty("view").Deserialize<View>(BlazorInteropOptions);
        IGoToParameters? goToParameters = document.RootElement.GetProperty("goToParameters")
            .Deserialize<IGoToParameters>(BlazorInteropOptions);

        AssertViewAndParameters(view, goToParameters);
    }

    private static void AssertViewAndParameters(View? view, IGoToParameters? goToParameters)
    {
        Assert.IsNotNull(view, "The abstract View must resolve to a concrete view.");
        Assert.IsInstanceOfType<MapView>(view);
        Assert.AreEqual(10, view.Zoom);
        Assert.IsInstanceOfType<Point>(view.Center);

        Assert.IsNotNull(goToParameters, "The IGoToParameters interface must resolve to a concrete type.");
        Assert.IsInstanceOfType<GoToParameters2D>(goToParameters);
    }
}
