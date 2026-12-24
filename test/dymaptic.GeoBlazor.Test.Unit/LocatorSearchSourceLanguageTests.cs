using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Serialization;
using Microsoft.AspNetCore.Components;
using System.Reflection;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="LocatorSearchSource.Language" /> is hand-written rather than generated, because
///     <c>CustomGenerationRules.json</c> lists the member under <c>CustomPropertiesToNotChange</c>. Nothing in the
///     generator therefore checks the three halves a working member needs: the Blazor parameter that carries the
///     value, the setter that pushes it to JavaScript after render, and the JSON member name the generated
///     TypeScript builder reads. These tests pin all three, so a root-file edit that drops one of them fails here
///     rather than in a browser.
/// </summary>
[TestClass]
public sealed class LocatorSearchSourceLanguageTests
{
    private const string LocatorURL = "https://example.com/arcgis/rest/services/World/GeocodeServer";

    [TestMethod]
    public void LanguageIsABlazorParameterWithAnAfterRenderSetterPair()
    {
        PropertyInfo? property = typeof(LocatorSearchSource)
            .GetProperty(nameof(LocatorSearchSource.Language), BindingFlags.Public | BindingFlags.Instance);

        Assert.IsNotNull(property, "LocatorSearchSource.Language is missing.");
        Assert.AreEqual(typeof(string), property.PropertyType, "LocatorSearchSource.Language changed type.");
        Assert.IsNotNull(property.SetMethod, "LocatorSearchSource.Language must have a setter.");
        Assert.IsTrue(property.SetMethod.IsPublic, "LocatorSearchSource.Language must have a public setter.");
        Assert.IsNotNull(property.GetCustomAttribute<ParameterAttribute>(),
            "LocatorSearchSource.Language must be a Blazor [Parameter] so it can be set in markup.");

        MethodInfo? getter = typeof(LocatorSearchSource).GetMethod("GetLanguage", BindingFlags.Public | BindingFlags.Instance);
        Assert.IsNotNull(getter, "LocatorSearchSource.GetLanguage is missing.");
        Assert.AreEqual(typeof(Task<string>), getter.ReturnType);

        MethodInfo? setter = typeof(LocatorSearchSource).GetMethod("SetLanguage", BindingFlags.Public | BindingFlags.Instance);
        Assert.IsNotNull(setter, "LocatorSearchSource.SetLanguage is missing.");
        Assert.AreEqual(typeof(Task), setter.ReturnType);
    }

    /// <summary>
    ///     The generated TypeScript builder reads the value off the serialized component as
    ///     <c>dotNetObject.language</c> and writes JavaScript's <c>language</c> back as
    ///     <c>dotNetLocatorSearchSource.language</c>. Both names come from this property serializing under the
    ///     default camel-case policy, so the name is part of the interop contract, not an implementation detail.
    /// </summary>
    [TestMethod]
    public void LanguageSerializesUnderTheNameTheTypeScriptBuilderReads()
    {
        // Reading the serialized form is only possible by building the component here, which is what BL0005 forbids.
#pragma warning disable BL0005
        var source = new LocatorSearchSource { Url = LocatorURL, Language = "es" };
#pragma warning restore BL0005

        string json = JsonSerializer.Serialize(source, GeoBlazorSerialization.JsonSerializerOptions);

        StringAssert.Contains(json, "\"language\":\"es\"",
            "LocatorSearchSource.Language no longer serializes as 'language', so the generated "
            + "locatorSearchSource.gb.ts would never send it to ArcGIS.");
    }
}