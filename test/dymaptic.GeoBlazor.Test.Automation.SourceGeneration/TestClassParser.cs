using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     Reads the test methods out of one test source file using Roslyn. Razor files are split into their
///     <c>@code</c> and <c>@functions</c> blocks (with render fragments blanked to a placeholder) before parsing, so
///     braces in strings, comments, lambdas, and markup are handled by the C# parser instead of by brace counting.
/// </summary>
public static class TestClassParser
{
    private const string WrappedHeader = "class __RazorTestFile\n{\n";
    private const string WrappedFooter = "\n}";

    private static readonly CSharpParseOptions ParseOptions = new(LanguageVersion.Preview);

    private static readonly string[] attributesToIgnore =
    [
        "TestClass",
        "Inject",
        "Parameter",
        "CascadingParameter",
        "IsolatedTest",
        "SuppressMessage"
    ];

    private static readonly Regex razorAttributeRegex =
        new(@"^\s*@attribute\s+(?<attributeContent>\[.*\])\s*$", RegexOptions.Compiled);

    private static readonly Regex nameofRegex =
        new(@"nameof\((?<typeOrMemberName>[A-Za-z0-9_.]+)\)", RegexOptions.Compiled);

    /// <summary>
    ///     Parses <paramref name="source"/> into the methods and class attributes a generated test class should carry.
    /// </summary>
    public static TestClassParseResult Parse(string source, bool isRazor)
    {
        var methods = new List<DiscoveredTestMethod>();
        var classAttributes = new List<string>();
        var issues = new List<ParseIssue>();
        int declaredCount = 0;

        if (!isRazor)
        {
            SyntaxTree tree = CSharpSyntaxTree.ParseText(source, ParseOptions);
            ProcessTree(tree, source, offset => offset, includeClassAttributes: true, methods, classAttributes,
                issues, ref declaredCount);
        }
        else
        {
            IReadOnlyList<RazorCodeBlock> blocks = RazorCodeBlockExtractor.Extract(source);

            foreach (RazorCodeBlock block in blocks)
            {
                string wrapped = WrappedHeader + block.Code + WrappedFooter;
                SyntaxTree tree = CSharpSyntaxTree.ParseText(wrapped, ParseOptions);
                int headerLength = WrappedHeader.Length;
                int codeLength = block.Code.Length;

                int MapOffset(int wrappedOffset)
                {
                    if (wrappedOffset <= headerLength)
                    {
                        return block.ContentStartOffset;
                    }

                    int withinCode = wrappedOffset - headerLength;

                    return withinCode >= codeLength
                        ? block.ContentStartOffset + codeLength
                        : block.ContentStartOffset + withinCode;
                }

                ProcessTree(tree, source, MapOffset, includeClassAttributes: false, methods, classAttributes,
                    issues, ref declaredCount);
            }

            ReadRazorAttributes(source, blocks, classAttributes);
        }

        return new TestClassParseResult(methods, classAttributes, issues, declaredCount);
    }

    private static void ProcessTree(
        SyntaxTree tree,
        string originalSource,
        Func<int, int> mapOffset,
        bool includeClassAttributes,
        List<DiscoveredTestMethod> methods,
        List<string> classAttributes,
        List<ParseIssue> issues,
        ref int declaredCount)
    {
        SyntaxNode root = tree.GetRoot();

        if (includeClassAttributes)
        {
            foreach (ClassDeclarationSyntax classDeclaration in root.DescendantNodes().OfType<ClassDeclarationSyntax>())
            {
                AddAttributes(classDeclaration.AttributeLists, classAttributes);
            }
        }

        List<AttributeSyntax> testAttributes = root.DescendantNodes()
            .OfType<AttributeSyntax>()
            .Where(IsTestMethodAttribute)
            .ToList();
        declaredCount += testAttributes.Count;

        foreach (AttributeSyntax attribute in testAttributes)
        {
            if (attribute.Parent is AttributeListSyntax { Parent: MethodDeclarationSyntax })
            {
                continue;
            }

            int originalOffset = mapOffset(attribute.SpanStart);
            (int lineNumber, int lineStart) = GetLinePosition(originalSource, originalOffset);
            string declaration = DescribeDeclaration(attribute);
            issues.Add(new ParseIssue(ParseIssueKind.UnreadableTestMethod, lineNumber, lineStart,
                $"Expected a method declaration after [TestMethod] but found '{Truncate(declaration)}'."));
        }

        foreach (MethodDeclarationSyntax method in root.DescendantNodes()
                     .OfType<MethodDeclarationSyntax>()
                     .OrderBy(method => method.SpanStart))
        {
            if (!method.AttributeLists.SelectMany(list => list.Attributes).Any(IsTestMethodAttribute))
            {
                continue;
            }

            if (method.Body is { OpenBraceToken.IsMissing: true } or { CloseBraceToken.IsMissing: true })
            {
                int methodOffset = mapOffset(method.SpanStart);
                (int lineNumber, int lineStart) = GetLinePosition(originalSource, methodOffset);
                issues.Add(new ParseIssue(ParseIssueKind.UnbalancedMethodBody, lineNumber, lineStart,
                    "The method body opened here never closes, so every test after it was ignored."));
            }

            var methodAttributes = new List<string>();
            AddAttributes(method.AttributeLists, methodAttributes, skipTestMethod: true);
            methods.Add(new DiscoveredTestMethod(method.Identifier.ValueText, methodAttributes));
        }

        var syntaxErrors = tree.GetDiagnostics()
            .Where(diagnostic => diagnostic.Severity == DiagnosticSeverity.Error)
            .ToList();

        if (syntaxErrors.Count > 0)
        {
            Diagnostic firstError = syntaxErrors[0];
            int mappedOffset = mapOffset(firstError.Location.SourceSpan.Start);
            (int lineNumber, int lineStart) = GetLinePosition(originalSource, mappedOffset);
            issues.Add(new ParseIssue(ParseIssueKind.UnreadableTestMethod, lineNumber, lineStart,
                $"The test source could not be parsed: {firstError.GetMessage()}"));
        }
    }

    private static void AddAttributes(
        SyntaxList<AttributeListSyntax> attributeLists,
        List<string> destination,
        bool skipTestMethod = false)
    {
        foreach (AttributeListSyntax attributeList in attributeLists)
        {
            foreach (AttributeSyntax attribute in attributeList.Attributes)
            {
                if (skipTestMethod && IsTestMethodAttribute(attribute))
                {
                    continue;
                }

                string? rendered = FormatAttribute(attribute);

                if (rendered is not null)
                {
                    destination.Add(rendered);
                }
            }
        }
    }

    private static string? FormatAttribute(AttributeSyntax attribute)
    {
        string name = GetSimpleAttributeName(attribute);

        if (attributesToIgnore.Contains(name, StringComparer.Ordinal))
        {
            return null;
        }

        return WithNameofReplaced($"[{attribute}]");
    }

    private static bool IsTestMethodAttribute(AttributeSyntax attribute)
    {
        return string.Equals(GetSimpleAttributeName(attribute), "TestMethod", StringComparison.Ordinal);
    }

    private static string GetSimpleAttributeName(AttributeSyntax attribute)
    {
        string name = attribute.Name switch
        {
            QualifiedNameSyntax qualified => qualified.Right.Identifier.ValueText,
            AliasQualifiedNameSyntax aliased => aliased.Name.Identifier.ValueText,
            SimpleNameSyntax simple => simple.Identifier.ValueText,
            _ => attribute.Name.ToString().Split('.').Last()
        };

        return name.EndsWith("Attribute", StringComparison.Ordinal)
            ? name.Substring(0, name.Length - "Attribute".Length)
            : name;
    }

    private static string DescribeDeclaration(AttributeSyntax attribute)
    {
        SyntaxNode? declaration = attribute.Parent?.Parent;

        return declaration switch
        {
            FieldDeclarationSyntax field => field.Declaration.ToString(),
            EventFieldDeclarationSyntax eventField => eventField.Declaration.ToString(),
            PropertyDeclarationSyntax property => property.Identifier.ValueText,
            LocalFunctionStatementSyntax localFunction => localFunction.Identifier.ValueText,
            null => attribute.ToString(),
            _ => declaration.ToString()
        };
    }

    private static void ReadRazorAttributes(
        string source,
        IReadOnlyList<RazorCodeBlock> blocks,
        List<string> classAttributes)
    {
        int offset = 0;
        string[] lines = source.Split('\n');

        for (int lineIndex = 0; lineIndex < lines.Length; lineIndex++)
        {
            string rawLine = lines[lineIndex];
            string line = rawLine.TrimEnd('\r');

            if (!IsInsideBlock(offset, blocks)
                && attributesToIgnore.All(attribute =>
                    line.IndexOf($"[{attribute}", StringComparison.Ordinal) < 0)
                && razorAttributeRegex.Match(line) is { Success: true } match)
            {
                classAttributes.Add(WithNameofReplaced(match.Groups["attributeContent"].Value));
            }

            offset += rawLine.Length + 1;
        }
    }

    private static bool IsInsideBlock(int offset, IReadOnlyList<RazorCodeBlock> blocks)
    {
        foreach (RazorCodeBlock block in blocks)
        {
            if (offset > block.BlockStart && offset < block.BlockEnd)
            {
                return true;
            }
        }

        return false;
    }

    private static (int LineNumber, int LineStartOffset) GetLinePosition(string source, int offset)
    {
        int limit = offset < 0 ? 0 : offset > source.Length ? source.Length : offset;
        int lineNumber = 1;
        int lineStart = 0;

        for (int index = 0; index < limit; index++)
        {
            if (source[index] == '\n')
            {
                lineNumber++;
                lineStart = index + 1;
            }
        }

        return (lineNumber, lineStart);
    }

    /// <summary>
    ///     Replaces <c>nameof(...)</c> with a string literal, because the generated class has no access to the member
    ///     the original declaration named.
    /// </summary>
    private static string WithNameofReplaced(string text)
    {
        return nameofRegex.Replace(text, match =>
        {
            string name = match.Groups["typeOrMemberName"].Value;

            return $"\"{name.Split('.').Last()}\"";
        });
    }

    private static string Truncate(string line)
    {
        const int maxLength = 60;

        return line.Length <= maxLength ? line : $"{line.Substring(0, maxLength)}...";
    }
}
