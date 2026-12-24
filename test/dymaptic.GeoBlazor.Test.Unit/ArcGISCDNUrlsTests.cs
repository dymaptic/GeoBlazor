namespace dymaptic.GeoBlazor.Test.Unit;


[TestClass]
public class ArcGISCDNUrlsTests
{
    [TestMethod]
    public void CalciteStylesheetCarriesThePinnedCalciteVersion()
    {
        // The Calcite CDN publishes a directory per released version, so the stylesheet path must carry
        // all three parts of the pinned @esri/calcite-components version.
        Assert.AreEqual(
            $"https://js.arcgis.com/calcite-components/{ArcGISSDKVersionInfo.CalciteVersion}/main.css",
            ArcGISCDNUrls.CalciteStylesheet);
    }

    [TestMethod]
    public void MapComponentsStylesheetUsesTheMajorMinorCdnPath()
    {
        // The map-components CDN path is the SDK's major.minor form.
        string majorMinor = string.Join('.',
            ArcGISSDKVersionInfo.ArcGISMapComponentsVersion.Split('.').Take(2));

        Assert.AreEqual($"https://js.arcgis.com/{majorMinor}/map-components/main.css",
            ArcGISCDNUrls.MapComponentsStylesheet);
    }

    [TestMethod]
    public void TheTwoHydrationStylesheetsStaySeparate()
    {
        // Calcite hydrates the calcite-* elements and map-components hydrates the arcgis-* elements.
        // Neither published file contains the other family's rules, so a collapse into one URL would
        // leave half the custom elements unstyled.
        Assert.AreNotEqual(ArcGISCDNUrls.CalciteStylesheet, ArcGISCDNUrls.MapComponentsStylesheet);
        Assert.StartsWith("https://js.arcgis.com/calcite-components/", ArcGISCDNUrls.CalciteStylesheet);
        Assert.StartsWith("https://js.arcgis.com/", ArcGISCDNUrls.MapComponentsStylesheet);
        Assert.DoesNotContain("/calcite-components/", ArcGISCDNUrls.MapComponentsStylesheet);
    }
}