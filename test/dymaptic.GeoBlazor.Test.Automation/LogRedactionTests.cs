namespace dymaptic.GeoBlazor.Test.Automation;

[TestClass]
public class LogRedactionTests
{
    [TestMethod]
    [DataRow("GET https://basemapstyles-api.arcgis.com/v2/styles?f=json&token=AAPKabc123def456 failed",
        "GET https://basemapstyles-api.arcgis.com/v2/styles?f=json&token=[REDACTED] failed")]
    [DataRow("https://example.com/x?TOKEN=secretvalue&f=json", "https://example.com/x?TOKEN=[REDACTED]&f=json")]
    [DataRow("url?apiKey=abc&x=1 and api_key=def", "url?apiKey=[REDACTED]&x=1 and api_key=[REDACTED]")]
    [DataRow("no credentials here", "no credentials here")]
    public void RedactsCredentialQueryParameters(string input, string expected)
    {
        Assert.AreEqual(expected, LogRedaction.Redact(input));
    }
}
