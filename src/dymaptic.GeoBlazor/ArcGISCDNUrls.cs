namespace dymaptic.GeoBlazor;

/// <summary>
///     The two CDN stylesheets GeoBlazor attaches at runtime when no custom asset path is configured.
///     Neither is redundant: the Calcite stylesheet hydrates the `calcite-*` elements while the
///     map-components stylesheet hydrates the `arcgis-*` elements, and the two published files share
///     no rules.
/// </summary>
internal static class ArcGISCDNUrls
{
    /// <summary>
    ///     The Calcite hydration stylesheet, pinned to the exact `@esri/calcite-components` version
    ///     read from `package.json`. The Calcite CDN publishes a directory per released version.
    /// </summary>
    public static string CalciteStylesheet =>
        $"{CDNRoot}/calcite-components/{ArcGISSDKVersionInfo.CalciteVersion}/main.css";

    /// <summary>
    ///     The map-components hydration stylesheet. The path keeps the SDK's major.minor form, the
    ///     same form the unified 5.x entry point uses; the patch-qualified path for the pinned version
    ///     resolves as well.
    /// </summary>
    public static string MapComponentsStylesheet =>
        $"{CDNRoot}/{MajorMinor(ArcGISSDKVersionInfo.ArcGISMapComponentsVersion)}/map-components/main.css";

    private const string CDNRoot = "https://js.arcgis.com";

    private static string MajorMinor(string version)
    {
        string[] parts = version.Split('.');

        return string.Join('.', parts.Take(2));
    }
}