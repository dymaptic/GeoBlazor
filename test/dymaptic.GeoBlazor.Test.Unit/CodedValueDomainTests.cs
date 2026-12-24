using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Model;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class CodedValueDomainTests
{
    [TestMethod]
    public async Task GetName_ReturnsNullWhenJsIsUnavailable()
    {
        var domain = new CodedValueDomain();
        var codedValue = new CodedValue(code: new AttributeValue("123"));

        string? result = await domain.GetName(codedValue.Code!);

        Assert.IsNull(result);
    }
}