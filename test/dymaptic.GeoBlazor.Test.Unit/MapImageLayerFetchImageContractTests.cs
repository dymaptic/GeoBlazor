using dymaptic.GeoBlazor.Components.Geometries;
using dymaptic.GeoBlazor.Options;
using dymaptic.GeoBlazor.Components.Layers;
using System.Reflection;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression coverage for the signature of <c>MapImageLayer.FetchImage</c>. The 5.1.17
///     regeneration lost the caller-supplied <see cref="CancellationToken" /> and moved the method onto Core's
///     <see cref="FetchImageOptions" /> while its <c>FetchImageHtmlAsString</c> sibling kept the Pro
///     <c>MapImageLayerFetchImageOptions</c> record. A caller can no longer cancel a fetch, and the two
///     siblings disagree about the options type they accept.
/// </summary>
/// <remarks>
///     Asserted with reflection rather than a rendered layer. The behavior the missing token removes - a
///     pre-canceled token canceling the call - needs a live JavaScript runtime, which is what the Pro
///     browser test <c>TestMapImageLayerFetchImageWithCancellation</c> covers. This test pins the contract
///     that makes that browser test possible, and it catches a regeneration that quietly drops the token
///     again.
/// </remarks>
[TestClass]
public sealed class MapImageLayerFetchImageContractTests
{
    private static readonly MethodInfo[] fetchImageOverloads = typeof(MapImageLayer)
        .GetMethods(BindingFlags.Public | BindingFlags.Instance)
        .Where(m => m.Name == nameof(MapImageLayer.FetchImage))
        .ToArray();

    /// <summary>
    ///     One public overload, taking the caller's token last. A second overload would let a four-argument
    ///     call bind to a token-less copy, which is the exact shape the regression produced.
    /// </summary>
    [TestMethod]
    public void FetchImageDeclaresASingleOverloadWithACallerCancellationToken()
    {
        Assert.HasCount(1, fetchImageOverloads,
            "MapImageLayer must declare exactly one FetchImage overload. A second one - the "
            + "generated copy the hand-written override replaced - would win overload resolution for a "
            + "four-argument call and silently drop cancellation.");

        ParameterInfo[] parameters = fetchImageOverloads[0].GetParameters();

        // extent, width, height, options, cancellationToken
        Assert.HasCount(5, parameters,
            "FetchImage must take the extent, the width, the height, the options, and a "
            + $"CancellationToken; it declares {parameters.Length} parameters: "
            + string.Join(", ", parameters.Select(p => $"{p.ParameterType.Name} {p.Name}")) + ".");

        Assert.AreEqual(typeof(Extent), parameters[0].ParameterType,
            "FetchImage's second parameter must be the extent.");

        ParameterInfo cancellationToken = parameters[^1];
        Assert.AreEqual(typeof(CancellationToken), cancellationToken.ParameterType,
            "FetchImage's last parameter must be the caller's CancellationToken, so a caller can cancel the "
            + "fetch.");
        Assert.IsTrue(cancellationToken.IsOptional,
            "The CancellationToken must be optional so existing callers keep compiling.");
    }

    /// <summary>
    ///     The two image methods on the class take the same options record. ArcGIS 5.x moved the type to
    ///     <c>FetchImageOptions</c>, which carries the abort signal in its <c>AbortOptions</c> base, so the
    ///     4.x-only Pro record no longer matches the SDK.
    /// </summary>
    [TestMethod]
    public void FetchImageAndFetchImageHtmlAsStringShareTheOptionsType()
    {
        ParameterInfo fetchImageOptions = OptionsParameterOf(nameof(MapImageLayer.FetchImage));
        ParameterInfo htmlOptions = OptionsParameterOf(nameof(MapImageLayer.FetchImageHtmlAsString));

        Assert.AreEqual(typeof(FetchImageOptions), fetchImageOptions.ParameterType,
            "FetchImage must take Core's FetchImageOptions.");

        Assert.AreEqual(typeof(FetchImageOptions), htmlOptions.ParameterType,
            "FetchImageHtmlAsString must take the same FetchImageOptions record as its FetchImage sibling. "
            + $"It takes {htmlOptions.ParameterType.Name}.");
    }

    private static ParameterInfo OptionsParameterOf(string methodName)
    {
        MethodInfo[] overloads = typeof(MapImageLayer)
            .GetMethods(BindingFlags.Public | BindingFlags.Instance)
            .Where(m => m.Name == methodName)
            .ToArray();

        Assert.HasCount(1, overloads, $"Expected exactly one {methodName} overload.");

        return overloads[0].GetParameters().Single(p => p.Name == "options");
    }
}