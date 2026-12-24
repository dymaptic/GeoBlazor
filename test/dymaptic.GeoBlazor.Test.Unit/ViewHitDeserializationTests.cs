using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Model;
using dymaptic.GeoBlazor.Serialization;
using System.Linq;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Verifies that a HitTestResult's <see cref="IViewHit" /> results deserialize correctly when the Pro
///     assembly is loaded (so MediaHit/RouteHit are also present). With all three IViewHit implementers in
///     play, <see cref="MultiTypeConverter{T}" /> takes its multi-type branch and must resolve the "graphic"
///     discriminator to <see cref="GraphicHit" /> — including the GeoBlazor-only LayerId — without throwing on
///     GraphicHit's parameterless-ctor-less positional record.
/// </summary>
[TestClass]
public sealed class ViewHitDeserializationTests
{
    [TestMethod]
    public void GraphicHit_DeserializesFromViewHit_WithLayerId_WhenProTypesPresent()
    {
        // Guard: ensure the multi-type branch is actually exercised (Pro adds MediaHit/RouteHit).
        int viewHitImplementers = GeoBlazorMetaData.GeoblazorTypes
            .Count(t => typeof(IViewHit).IsAssignableFrom(t) && t is { IsClass: true, IsAbstract: false });
        Assert.IsGreaterThan(1, viewHitImplementers,
            $"Expected multiple IViewHit implementers with Pro loaded, found {viewHitImplementers}.");

        var layerId = Guid.NewGuid();
        string json = $$"""
                        { "type": "graphic", "layerId": "{{layerId}}" }
                        """;

        // Mirror GeoBlazorSerialization.JsonSerializerOptions (camelCase JSON, case-insensitive matching);
        // MultiTypeConverter propagates these options to the nested GraphicHit deserialization.
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true
        };

        // The [JsonConverter(MultiTypeConverter<IViewHit>)] attribute on IViewHit applies automatically.
        IViewHit? hit = JsonSerializer.Deserialize<IViewHit>(json, options);

        Assert.IsNotNull(hit, "IViewHit deserialization returned null.");
        Assert.IsInstanceOfType<GraphicHit>(hit);
        Assert.AreEqual(layerId, ((GraphicHit)hit).LayerId);
    }
}