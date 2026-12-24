using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using dymaptic.GeoBlazor.Components.Symbols;
using System.Linq;
using System.Text.Json;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Verifies that every <see cref="ICIMSymbolAnimation" /> subtype resolves to its own concrete type when a
///     CIM symbol's <c>animations</c> array comes back from JS. All six subtypes share the
///     <c>animatedSymbolProperties</c> property, so the only thing separating them is the <c>type</c>
///     discriminator (real CIM JSON) or the one or two properties unique to each subtype (the shape GeoBlazor's
///     own <c>buildJsCIMSymbolAnimation*</c> builders emit, which do not write <c>type</c>). Getting either
///     wrong silently swaps one animation subtype for another - the failure mode fixed in the
///     <c>cIMSymbolAnimationBase.gb.ts</c> dispatch, and previously untested anywhere.
/// </summary>
[TestClass]
public sealed class CIMSymbolAnimationDiscriminatorTests
{
    [TestMethod]
    public void AllAnimationSubtypesAreCandidates()
    {
        // Guard: without multiple candidates MultiTypeConverter short-circuits and every assertion below
        // would pass vacuously.
        int implementers = GeoBlazorMetaData.GeoblazorTypes
            .Count(t => typeof(ICIMSymbolAnimation).IsAssignableFrom(t) && t is { IsClass: true, IsAbstract: false });
        Assert.AreEqual(6, implementers,
            $"Expected the six CIMSymbolAnimation subtypes to be discoverable, found {implementers}.");
    }

    [TestMethod]
    [DataRow("CIMSymbolAnimationRotation", "\"rotateClockwise\": true, \"toRotation\": 90",
        typeof(CIMSymbolAnimationRotation))]
    [DataRow("CIMSymbolAnimationScale", "\"scaleFactor\": 2.5", typeof(CIMSymbolAnimationScale))]
    [DataRow("CIMSymbolAnimationColor", "\"toColor\": [255, 0, 0, 1]", typeof(CIMSymbolAnimationColor))]
    [DataRow("CIMSymbolAnimationSize", "\"toSize\": 20", typeof(CIMSymbolAnimationSize))]
    [DataRow("CIMSymbolAnimationOffset", "\"offsetX\": 5, \"offsetY\": -3", typeof(CIMSymbolAnimationOffset))]
    [DataRow("CIMSymbolAnimationTransparency", "\"toTransparency\": 0.5",
        typeof(CIMSymbolAnimationTransparency))]
    public void AnimationResolvesFromTypeDiscriminator(string typeValue, string subtypeJson, Type expectedType)
    {
        string json = $$"""
                        {
                            "type": "{{typeValue}}",
                            "animatedSymbolProperties": { "duration": 2, "playAnimation": true },
                            {{subtypeJson}}
                        }
                        """;

        ICIMSymbolAnimation? animation = Deserialize(json);

        Assert.IsNotNull(animation, $"'{typeValue}' deserialization returned null.");
        Assert.IsInstanceOfType(animation, expectedType,
            $"'{typeValue}' resolved to {animation.GetType().Name} instead of {expectedType.Name}.");
    }

    /// <summary>
    ///     GeoBlazor's own JS builders never write a <c>type</c> field, so a round-tripped animation is
    ///     identified purely by which properties it carries. Rotation and Scale are the pair the discriminator
    ///     bug swapped, so they matter most here.
    /// </summary>
    [TestMethod]
    [DataRow("\"rotateClockwise\": true, \"toRotation\": 90", typeof(CIMSymbolAnimationRotation))]
    [DataRow("\"scaleFactor\": 2.5", typeof(CIMSymbolAnimationScale))]
    [DataRow("\"toColor\": [255, 0, 0, 1]", typeof(CIMSymbolAnimationColor))]
    [DataRow("\"toSize\": 20", typeof(CIMSymbolAnimationSize))]
    [DataRow("\"offsetX\": 5, \"offsetY\": -3", typeof(CIMSymbolAnimationOffset))]
    [DataRow("\"toTransparency\": 0.5", typeof(CIMSymbolAnimationTransparency))]
    public void AnimationResolvesFromPropertyShapeWithoutTypeDiscriminator(string subtypeJson, Type expectedType)
    {
        string json = $$"""
                        {
                            "animatedSymbolProperties": { "duration": 2, "playAnimation": true },
                            {{subtypeJson}}
                        }
                        """;

        ICIMSymbolAnimation? animation = Deserialize(json);

        Assert.IsNotNull(animation, $"Deserialization of {expectedType.Name}'s shape returned null.");
        Assert.IsInstanceOfType(animation, expectedType,
            $"Property shape resolved to {animation.GetType().Name} instead of {expectedType.Name}.");
    }

    /// <summary>
    ///     Resolving to the right type is not enough - the subtype's own values must survive, and the shared
    ///     <c>animatedSymbolProperties</c> must not be dropped by whichever branch handled the object.
    /// </summary>
    [TestMethod]
    public void RotationAndScaleKeepTheirOwnValues()
    {
        var rotation = Deserialize("""
                                   {
                                       "type": "CIMSymbolAnimationRotation",
                                       "animatedSymbolProperties": { "duration": 2, "playAnimation": true },
                                       "rotateClockwise": true,
                                       "toRotation": 90
                                   }
                                   """) as CIMSymbolAnimationRotation;

        Assert.IsNotNull(rotation);
        Assert.IsTrue(rotation!.RotateClockwise!.Value);
        Assert.AreEqual(90d, rotation.ToRotation!.Value);
        Assert.IsNotNull(rotation.AnimatedSymbolProperties);
        Assert.AreEqual(2d, rotation.AnimatedSymbolProperties!.Duration!.Value);

        var scale = Deserialize("""
                                {
                                    "type": "CIMSymbolAnimationScale",
                                    "animatedSymbolProperties": { "duration": 2, "playAnimation": true },
                                    "scaleFactor": 2.5
                                }
                                """) as CIMSymbolAnimationScale;

        Assert.IsNotNull(scale);
        Assert.AreEqual(2.5d, scale!.ScaleFactor!.Value);
        Assert.IsNotNull(scale.AnimatedSymbolProperties);
        Assert.AreEqual(2d, scale.AnimatedSymbolProperties!.Duration!.Value);
    }

    // Mirrors GeoBlazorSerialization.JsonSerializerOptions (camelCase JSON, case-insensitive matching);
    // MultiTypeConverter propagates these options to the nested subtype deserialization.
    private static ICIMSymbolAnimation? Deserialize(string json)
    {
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true
        };

        // The [JsonConverter(MultiTypeConverter<ICIMSymbolAnimation>)] attribute on the interface applies
        // automatically.
        return JsonSerializer.Deserialize<ICIMSymbolAnimation>(json, options);
    }
}