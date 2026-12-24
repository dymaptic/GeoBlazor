using dymaptic.GeoBlazor.Model;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class AttributeValueTests
{
    [TestMethod]
    [DataRow("\"123\"")]
    [DataRow("123.5")]
    public void JsonRoundTrip_PreservesSourceTokenKind(string sourceJson)
    {
        AttributeValue? value = JsonSerializer.Deserialize<AttributeValue>(sourceJson);

        Assert.IsNotNull(value);
        Assert.AreEqual(sourceJson, JsonSerializer.Serialize(value));
    }
}