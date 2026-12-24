using dymaptic.GeoBlazor.Settings;
using System.Text;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public class RegistrationValidatorTests
{
    [TestInitialize]
    public void TestInitialize()
    {
        RegistrationValidator.ResetForTests();
        _originalOut = Console.Out;
        _consoleOutput = new StringWriter();
        Console.SetOut(_consoleOutput);
    }

    [TestCleanup]
    public void TestCleanup()
    {
        Console.SetOut(_originalOut!);
        RegistrationValidator.ResetForTests();
    }

    [TestMethod]
    public async Task NoKey_ShowsRegistrationMessage()
    {
        RegistrationValidator validator = new(new GeoBlazorSettings(), new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.Contains(MessageFragment, _consoleOutput!.ToString());
    }

    [TestMethod]
    public async Task MalformedKey_ShowsRegistrationMessageAndDoesNotThrow()
    {
        string notJson = Convert.ToBase64String(Encoding.UTF8.GetBytes("this is not json"));

        foreach (string key in new[] { "not base64 at all!", notJson, "." })
        {
            RegistrationValidator.ResetForTests();
            _consoleOutput!.GetStringBuilder().Clear();
            RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = key },
                new FakeJsRuntime());

            await validator.ValidateLicense();

            Assert.Contains(MessageFragment, _consoleOutput.ToString(), $"Key '{key}' should not be recognized");
        }
    }

    [TestMethod]
    public async Task CoreFreeKey_IsRecognizedAndShowsNoMessage()
    {
        string key = BuildKey("GeoBlazorCore", "Free", 1);
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = key }, new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    [TestMethod]
    public async Task CoreKeyWithWrongTypeVersionOrSoftware_IsNotRecognized()
    {
        foreach (string key in new[]
                 {
                     BuildKey("GeoBlazorCore", "Paid", 1), BuildKey("GeoBlazorCore", "Free", 2),
                     BuildKey("SomethingElse", "Free", 1)
                 })
        {
            RegistrationValidator.ResetForTests();
            _consoleOutput!.GetStringBuilder().Clear();
            RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = key },
                new FakeJsRuntime());

            await validator.ValidateLicense();

            Assert.Contains(MessageFragment, _consoleOutput.ToString());
        }
    }

    /// <summary>
    ///     Pins the V4 free-key payload as a base64 literal, which a blanket text replacement of "GeoBlazorCore" would
    ///     not rewrite. The other tests build their keys from the same string the validator compares against, so a
    ///     rename that changed both together would still pass them while every key already issued stopped working.
    ///     The first payload decodes to {"Software":"GeoBlazorCore","LicenseType":"Free","LicenseVersion":1}.
    /// </summary>
    [TestMethod]
    public async Task V4FreeKeyPayload_IsRecognizedByItsLiteralBase64()
    {
        const string v4FreeKey = "eyJTb2Z0d2FyZSI6Ikdlb0JsYXpvckNvcmUiLCJMaWNlbnNlVHlwZSI6IkZyZWUiLCJMaWNlbnNlVmVyc2lvbiI6MX0=";
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = v4FreeKey },
            new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    /// <summary>
    ///     The renamed product value is not a valid Software value until the licensing server issues it, so a key
    ///     naming "GeoBlazor" (decoded: {"Software":"GeoBlazor","LicenseType":"Free","LicenseVersion":1}) is rejected.
    /// </summary>
    [TestMethod]
    public async Task RenamedSoftwareValue_IsNotRecognized()
    {
        const string renamedKey = "eyJTb2Z0d2FyZSI6Ikdlb0JsYXpvciIsIkxpY2Vuc2VUeXBlIjoiRnJlZSIsIkxpY2Vuc2VWZXJzaW9uIjoxfQ==";
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = renamedKey },
            new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.Contains(MessageFragment, _consoleOutput!.ToString());
    }

    /// <summary>
    ///     The V5 free key GeoBlazor.com issues is recognized. Pinned as a base64 literal for the same reason as the
    ///     V4 payload above: a blanket text replacement of "GeoBlazor" would rewrite the strings the validator compares
    ///     against, while the keys already handed out keep their bytes.
    ///     The payload decodes to {"Software":"GeoBlazor","LicenseType":"Free","LicenseVersion":2}.
    /// </summary>
    [TestMethod]
    public async Task V5FreeKeyPayload_IsRecognizedByItsLiteralBase64()
    {
        const string v5FreeKey = "eyJTb2Z0d2FyZSI6Ikdlb0JsYXpvciIsIkxpY2Vuc2VUeXBlIjoiRnJlZSIsIkxpY2Vuc2VWZXJzaW9uIjoyfQ==";
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = v5FreeKey },
            new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    /// <summary>
    ///     The V5 payload also carries an IssuanceId, which the validator ignores, so the key the site issues today is
    ///     recognized exactly as one without the field.
    /// </summary>
    [TestMethod]
    public async Task V5FreeKeyPayloadWithIssuanceId_IsRecognized()
    {
        const string payload =
            """{"Software":"GeoBlazor","LicenseType":"Free","LicenseVersion":2,"IssuanceId":"3f2504e0-4f89-41d3-9a0c-0305e82c3301"}""";
        string key = Convert.ToBase64String(Encoding.UTF8.GetBytes(payload));
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = key }, new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    /// <summary>
    ///     Only LicenseVersion 2 is the V5 free key, so a broader match on the new Software value stays out:
    ///     {"Software":"GeoBlazor","LicenseType":"Free","LicenseVersion":3} is rejected.
    /// </summary>
    [TestMethod]
    public async Task V5KeyWithUnknownVersion_IsNotRecognized()
    {
        const string unknownVersionKey = "eyJTb2Z0d2FyZSI6Ikdlb0JsYXpvciIsIkxpY2Vuc2VUeXBlIjoiRnJlZSIsIkxpY2Vuc2VWZXJzaW9uIjozfQ==";
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = unknownVersionKey },
            new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.Contains(MessageFragment, _consoleOutput!.ToString());
    }

    [TestMethod]
    public async Task ProKeyWithSignature_IsRecognizedAndShowsNoMessage()
    {
        string key = $"{BuildKey("GeoBlazorPro", "Standard", 3)}.{Convert.ToBase64String("signature"u8.ToArray())}";
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = key }, new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    [TestMethod]
    public async Task LicenseKeyFallback_IsRecognizedWhenRegistrationKeyIsMissing()
    {
        string key = $"{BuildKey("GeoBlazorPro", "Standard", 3)}.c2ln";
        RegistrationValidator validator = new(new GeoBlazorSettings { LicenseKey = key }, new FakeJsRuntime());

        await validator.ValidateLicense();

        Assert.DoesNotContain(MessageFragment, _consoleOutput!.ToString());
    }

    [TestMethod]
    public async Task MessageIsShownOnlyOncePerAppRun()
    {
        GeoBlazorSettings settings = new();
        RegistrationValidator first = new(settings, new FakeJsRuntime());
        RegistrationValidator second = new(settings, new FakeJsRuntime());

        await first.ValidateLicense();
        await first.ValidateLicense();
        await second.ValidateLicense();

        string output = _consoleOutput!.ToString();
        int firstIndex = output.IndexOf(MessageFragment, StringComparison.Ordinal);

        Assert.IsGreaterThanOrEqualTo(0, firstIndex);
        Assert.AreEqual(-1, output.IndexOf(MessageFragment, firstIndex + 1, StringComparison.Ordinal));
    }

    [TestMethod]
    public async Task ServerRuntime_AlsoWritesMessageToBrowserConsole()
    {
        RemoteFakeJsRuntime jsRuntime = new();
        RegistrationValidator validator = new(new GeoBlazorSettings(), jsRuntime);

        await validator.ValidateLicense();

        Assert.AreEqual("console.log", jsRuntime.LastIdentifier);
        Assert.IsNotNull(jsRuntime.LastArgs);
        Assert.Contains(MessageFragment, jsRuntime.LastArgs!.Single()!.ToString()!);
    }

    [TestMethod]
    public async Task ClientRuntime_DoesNotWriteToBrowserConsole()
    {
        FakeJsRuntime jsRuntime = new();
        RegistrationValidator validator = new(new GeoBlazorSettings(), jsRuntime);

        await validator.ValidateLicense();

        Assert.IsNull(jsRuntime.LastIdentifier);
    }

    [TestMethod]
    public async Task ValidateLicense_NeverThrows_WhenBrowserConsoleCallFails()
    {
        RemoteFakeJsRuntime jsRuntime = new() { ThrowOnInvoke = true };
        RegistrationValidator validator = new(new GeoBlazorSettings { RegistrationKey = "garbage" }, jsRuntime);

        await validator.ValidateLicense();

        Assert.Contains(MessageFragment, _consoleOutput!.ToString());
    }

    private static string BuildKey(string software, string licenseType, int licenseVersion)
    {
        string json = JsonSerializer.Serialize(new
        {
            Software = software,
            LicenseType = licenseType,
            LicenseVersion = licenseVersion
        });

        return Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
    }

    private const string MessageFragment = "https://geoblazor.com/keys";
    private TextWriter? _originalOut;
    private StringWriter? _consoleOutput;


    // RegistrationValidator detects Blazor Server by the runtime type name containing "Remote"
    private class RemoteFakeJsRuntime : FakeJsRuntime;
}