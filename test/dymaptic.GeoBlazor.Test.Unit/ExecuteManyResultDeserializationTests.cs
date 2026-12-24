using dymaptic.GeoBlazor.Results;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;


[TestClass]
public sealed class ExecuteManyResultDeserializationTests
{
    [TestMethod]
    public void ExecuteManyResult_DeserializesNestedPolygonIds()
    {
        const string json = """{"ids":[[0],[0,1],[1]],"results":[]}""";
        var options = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true
        };

        ExecuteManyResult? result = JsonSerializer.Deserialize<ExecuteManyResult>(json, options);

        Assert.IsNotNull(result);
        Assert.HasCount(3, result.Ids);
        Assert.AreEqual("[[0],[0,1],[1]]", JsonSerializer.Serialize(result.Ids));
        Assert.IsEmpty(result.Results);
    }
}