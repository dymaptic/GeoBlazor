using System.Reflection;
using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     ArcGIS never autocasts the <c>color</c> of a break, and <c>ClassedColorSlider.getPropsForStop</c> passes it to
///     <c>Color.fromString</c> unless it is already a <c>Color</c>. The plain RGBA array a <c>MapColor</c> serializes to
///     therefore threw <c>r2.toLowerCase is not a function</c> and the slider never rendered. These checks read
///     the hand-written <c>colorBreak.ts</c> because the Core unit project has no JavaScript runtime.
/// </summary>
[TestClass]
public class ColorBreakTypeScriptBuilderTests
{
    [TestMethod]
    public void JsBuilder_WrapsColorInAnArcGisColorInstance()
    {
        string source = ReadScript("colorBreak.ts");
        string body = GetFunctionBody(source, "buildJsColorBreak");

        StringAssert.Contains(source, "import Color from '@arcgis/core/Color';");
        Assert.IsTrue(Regex.IsMatch(body, @"\.color\s*=\s*new Color\("),
            "buildJsColorBreak must assign the break color as a `new Color(...)`");
        Assert.IsLessThan(body.IndexOf("return ", StringComparison.Ordinal), body.IndexOf("new Color(", StringComparison.Ordinal),
            "the Color must be built before the function returns");
    }

    [TestMethod]
    public void DotNetBuilder_ReturnsAColorInstanceAsRgbaValues()
    {
        string body = GetFunctionBody(ReadScript("colorBreak.ts"), "buildDotNetColorBreak");

        Assert.IsTrue(Regex.IsMatch(body, @"instanceof Color"), "a Color instance must be detected");
        Assert.IsTrue(Regex.IsMatch(body, @"\.color\s*=\s*\w+\.color\.toRgba\(\)"),
            "a Color must go back to C# as RGBA values, which MapColorConverter reads");
    }

    [TestMethod]
    public void RootScript_StillDelegatesToTheGeneratedBuilders()
    {
        string source = ReadScript("colorBreak.ts");

        StringAssert.Contains(GetFunctionBody(source, "buildJsColorBreak"), "buildJsColorBreakGenerated(");
        StringAssert.Contains(GetFunctionBody(source, "buildDotNetColorBreak"), "buildDotNetColorBreakGenerated(");
    }

    private static string GetFunctionBody(string source, string functionName)
    {
        int start = source.IndexOf($"function {functionName}(", StringComparison.Ordinal);
        Assert.AreNotEqual(-1, start, $"{functionName} is missing from colorBreak.ts");
        int next = source.IndexOf("\nexport function ", start + 1, StringComparison.Ordinal);

        return next == -1 ? source[start..] : source[start..next];
    }

    private static string ReadScript(string fileName)
    {
        string repositoryRoot = Path.GetFullPath(
            Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location!)!, "../../../../../"));

        return File.ReadAllText(Path.Combine(repositoryRoot, "src", "dymaptic.GeoBlazor", "Scripts", fileName));
    }
}
