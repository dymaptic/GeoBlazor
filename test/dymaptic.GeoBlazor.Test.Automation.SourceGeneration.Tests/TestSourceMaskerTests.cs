namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration.Tests;

/// <summary>
///     Pins the structural view itself: anything the compiler ignores has to read as whitespace, or a brace inside it
///     moves a boundary the generator depends on.
/// </summary>
[TestClass]
public class TestSourceMaskerTests
{
    [TestMethod]
    public void TestBracesInLiteralsAndCommentsAreMasked()
    {
        const string source = """"
                              private const string Regular = "an unbalanced { brace";
                              private const string Verbatim = @"a ""quoted"" unbalanced } brace";
                              private const string Raw = """an unbalanced { brace""";
                              private const string Interpolated = $"value {Regular} and {Verbatim} braces {{ escaped }}";
                              // A line comment with a { brace.
                              /* A block comment with a } brace. */
                              char open = '{';
                              char close = '}';
                              """";
        string masked = TestSourceMasker.Mask(source, isRazor: false);

        Assert.AreEqual(source.Length, masked.Length);
        Assert.AreNotEqual(0, NetBraces(source),
            "The fixture must hold unbalanced braces for the test to mean anything.");
        Assert.AreEqual(0, NetBraces(masked), masked);
    }

    [TestMethod]
    public void TestMarkupBracesAreMaskedButCodeBlockBracesAreKept()
    {
        const string source = """
                              <style>
                                  .test-runner { display: block;
                              </style>

                              @code {
                                  public void Method()
                                  {
                                  }
                              }
                              """;
        string masked = TestSourceMasker.Mask(source, isRazor: true);

        Assert.AreEqual(source.Length, masked.Length);
        Assert.AreEqual(1, NetBraces(source));
        Assert.AreEqual(0, NetBraces(masked), masked);
    }

    [TestMethod]
    public void TestAttributeNamesInsideCommentsAndLiteralsAreMasked()
    {
        const string source = """
                              public class Tests
                              {
                                  // [TestMethod]
                                  private const string Name = "[TestMethod]";
                                  /* [TestMethod] */
                                  [TestMethod]
                                  public void TestReal() { }
                              }
                              """;
        string masked = TestSourceMasker.Mask(source, isRazor: false);

        Assert.AreEqual(1, CountOccurrences(masked, "[TestMethod]"));
    }

    [TestMethod]
    public void TestInterpolatedStringWithNestedLiteralAndBracesIsMasked()
    {
        const string source = """
                              var text = $"outer {new { A = 1 }} and {Count}";
                              var escaped = $"an unbalanced {{ brace";
                              """;
        string masked = TestSourceMasker.Mask(source, isRazor: false);

        Assert.AreEqual(source.Length, masked.Length);
        Assert.AreNotEqual(0, NetBraces(source));
        Assert.AreEqual(0, NetBraces(masked), masked);
    }

    private static int NetBraces(string value)
    {
        return value.Count(character => character == '{') - value.Count(character => character == '}');
    }

    private static int CountOccurrences(string value, string substring)
    {
        var count = 0;
        var index = 0;

        while ((index = value.IndexOf(substring, index, StringComparison.Ordinal)) >= 0)
        {
            count++;
            index += substring.Length;
        }

        return count;
    }
}
