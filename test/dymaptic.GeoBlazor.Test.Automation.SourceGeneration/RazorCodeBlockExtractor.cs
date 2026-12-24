namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     A Razor <c>@code</c> or <c>@functions</c> block, with render fragments replaced by a C# placeholder so Roslyn
///     can parse the surrounding declarations.
/// </summary>
/// <param name="Code">The block body, padded to the same length as the source range it came from.</param>
/// <param name="ContentStartOffset">The zero-based offset in the file where the block body begins.</param>
/// <param name="BlockStart">The zero-based offset of the block's opening brace.</param>
/// <param name="BlockEnd">The zero-based offset of the block's closing brace, or the file length when unclosed.</param>
internal sealed record RazorCodeBlock(string Code, int ContentStartOffset, int BlockStart, int BlockEnd);

/// <summary>
///     Finds the C# code blocks of a Razor test file without counting braces over markup. Markup outside code blocks
///     is skipped; inside a code block, strings, comments, character literals, and Razor render fragments are skipped
///     or blanked so braces and tags in them cannot move a declaration boundary.
/// </summary>
internal static class RazorCodeBlockExtractor
{
    public static IReadOnlyList<RazorCodeBlock> Extract(string source)
    {
        var blocks = new List<RazorCodeBlock>();
        int index = 0;

        while (index < source.Length)
        {
            if (source[index] != '@')
            {
                index++;
                continue;
            }

            if (index + 1 < source.Length && source[index + 1] == '@')
            {
                index += 2;
                continue;
            }

            if (index + 1 < source.Length && source[index + 1] == '*')
            {
                index = SkipRazorComment(source, index);
                continue;
            }

            if (StartsWith(source, index, "<!--"))
            {
                index = SkipAfter(source, index + 4, "-->");
                continue;
            }

            if (index + 1 < source.Length && source[index + 1] == '(')
            {
                index = TestSourceMasker.FindBalancedEnd(source, index + 1, '(', ')');
                continue;
            }

            if (index + 1 < source.Length && source[index + 1] == '{')
            {
                int close = FindCodeBlockClose(source, index + 1);
                index = close < source.Length ? close + 1 : source.Length;
                continue;
            }

            if (TryMatchBlockDirective(source, index, "code", out int openBrace)
                || TryMatchBlockDirective(source, index, "functions", out openBrace))
            {
                int close = FindCodeBlockClose(source, openBrace);
                int contentEnd = close < source.Length ? close : source.Length;
                string code = BuildSanitizedCode(source, openBrace + 1, contentEnd);
                blocks.Add(new RazorCodeBlock(code, openBrace + 1, openBrace, contentEnd));
                index = close < source.Length ? close + 1 : source.Length;
                continue;
            }

            index++;
        }

        return blocks;
    }

    private static bool TryMatchBlockDirective(string source, int atIndex, string keyword, out int openBrace)
    {
        openBrace = -1;
        int keywordStart = atIndex + 1;

        if (keywordStart + keyword.Length > source.Length)
        {
            return false;
        }

        if (string.CompareOrdinal(source, keywordStart, keyword, 0, keyword.Length) != 0)
        {
            return false;
        }

        int afterKeyword = keywordStart + keyword.Length;

        if (afterKeyword < source.Length
            && (char.IsLetterOrDigit(source[afterKeyword]) || source[afterKeyword] == '_'))
        {
            return false;
        }

        int cursor = afterKeyword;

        while (cursor < source.Length && char.IsWhiteSpace(source[cursor]))
        {
            cursor++;
        }

        if (cursor >= source.Length || source[cursor] != '{')
        {
            return false;
        }

        openBrace = cursor;
        return true;
    }

    private static string BuildSanitizedCode(string source, int start, int end)
    {
        if (start >= end)
        {
            return string.Empty;
        }

        var characters = new char[end - start];

        for (int index = 0; index < characters.Length; index++)
        {
            characters[index] = source[start + index];
        }

        int cursor = start;

        while (cursor < end)
        {
            if (source[cursor] == '@' && cursor + 1 < end && source[cursor + 1] == '<')
            {
                int fragmentEnd = Math.Min(FindRenderFragmentEnd(source, cursor), end);
                ReplaceWithExpression(characters, source, start, cursor, fragmentEnd);
                cursor = fragmentEnd;
                continue;
            }

            if (source[cursor] == '@' && cursor + 1 < end && source[cursor + 1] == '*')
            {
                int commentEnd = Math.Min(SkipRazorComment(source, cursor), end);
                ReplaceWithWhitespace(characters, source, start, cursor, commentEnd);
                cursor = commentEnd;
                continue;
            }

            int afterToken = TestSourceMasker.SkipNonCodeToken(source, cursor, out bool skipped);

            if (skipped)
            {
                cursor = Math.Min(afterToken, end);
                continue;
            }

            cursor++;
        }

        return new string(characters);
    }

    private static void ReplaceWithExpression(
        char[] characters,
        string source,
        int sliceStart,
        int rangeStart,
        int rangeEnd)
    {
        int firstLineLength = 0;

        while (rangeStart + firstLineLength < rangeEnd
               && source[rangeStart + firstLineLength] is not ('\n' or '\r'))
        {
            firstLineLength++;
        }

        string replacement = firstLineLength >= "default".Length
            ? "default"
            : firstLineLength >= "null".Length
                ? "null"
                : "0";
        int replacementCursor = 0;

        for (int index = rangeStart; index < rangeEnd; index++)
        {
            char original = source[index];

            if (original is '\n' or '\r')
            {
                characters[index - sliceStart] = original;
            }
            else if (replacementCursor < replacement.Length)
            {
                characters[index - sliceStart] = replacement[replacementCursor++];
            }
            else
            {
                characters[index - sliceStart] = ' ';
            }
        }
    }

    private static void ReplaceWithWhitespace(
        char[] characters,
        string source,
        int sliceStart,
        int rangeStart,
        int rangeEnd)
    {
        for (int index = rangeStart; index < rangeEnd; index++)
        {
            char original = source[index];
            characters[index - sliceStart] = original is '\n' or '\r' ? original : ' ';
        }
    }

    private static int FindCodeBlockClose(string source, int openBraceIndex)
    {
        int cursor = openBraceIndex + 1;
        int depth = 1;

        while (cursor < source.Length)
        {
            if (source[cursor] == '@' && cursor + 1 < source.Length)
            {
                if (source[cursor + 1] == '*')
                {
                    cursor = SkipRazorComment(source, cursor);
                    continue;
                }

                if (source[cursor + 1] == '<')
                {
                    cursor = FindRenderFragmentEnd(source, cursor);
                    continue;
                }
            }

            int afterToken = TestSourceMasker.SkipNonCodeToken(source, cursor, out bool skipped);

            if (skipped)
            {
                cursor = afterToken;
                continue;
            }

            char current = source[cursor];

            if (current == '{')
            {
                depth++;
            }
            else if (current == '}')
            {
                depth--;

                if (depth == 0)
                {
                    return cursor;
                }
            }

            cursor++;
        }

        return source.Length;
    }

    private static int FindRenderFragmentEnd(string source, int atIndex)
    {
        int cursor = atIndex + 1;
        var openTags = new Stack<string>();

        while (cursor < source.Length)
        {
            if (StartsWith(source, cursor, "<!--"))
            {
                cursor = SkipAfter(source, cursor + 4, "-->");
                continue;
            }

            if (source[cursor] == '@' && cursor + 1 < source.Length)
            {
                if (source[cursor + 1] == '*')
                {
                    cursor = SkipRazorComment(source, cursor);
                    continue;
                }

                if (source[cursor + 1] == '(')
                {
                    cursor = TestSourceMasker.FindBalancedEnd(source, cursor + 1, '(', ')');
                    continue;
                }

                if (source[cursor + 1] == '<')
                {
                    cursor = FindRenderFragmentEnd(source, cursor);
                    continue;
                }

                if (source[cursor + 1] == '{')
                {
                    int close = FindCodeBlockClose(source, cursor + 1);
                    cursor = close < source.Length ? close + 1 : source.Length;
                    continue;
                }

                if (char.IsLetter(source[cursor + 1]) || source[cursor + 1] == '_')
                {
                    cursor = SkipImplicitExpression(source, cursor);
                    continue;
                }

                cursor++;
                continue;
            }

            if (source[cursor] == '<')
            {
                if (cursor + 1 < source.Length && source[cursor + 1] == '/')
                {
                    int nameStart = cursor + 2;
                    int nameEnd = ReadTagNameEnd(source, nameStart);
                    int tagEnd = FindTagEnd(source, nameEnd, out _);

                    if (tagEnd >= source.Length)
                    {
                        return source.Length;
                    }

                    if (openTags.Count > 0)
                    {
                        openTags.Pop();
                    }

                    cursor = tagEnd + 1;

                    if (openTags.Count == 0)
                    {
                        return cursor;
                    }

                    continue;
                }

                if (cursor + 1 < source.Length && IsTagNameStart(source[cursor + 1]))
                {
                    int nameStart = cursor + 1;
                    int nameEnd = ReadTagNameEnd(source, nameStart);
                    string name = source.Substring(nameStart, nameEnd - nameStart);
                    int tagEnd = FindTagEnd(source, nameEnd, out bool selfClosing);

                    if (tagEnd >= source.Length)
                    {
                        return source.Length;
                    }

                    cursor = tagEnd + 1;

                    if (selfClosing)
                    {
                        if (openTags.Count == 0)
                        {
                            return cursor;
                        }
                    }
                    else if (!IsVoidTag(name))
                    {
                        openTags.Push(name.ToLowerInvariant());
                    }

                    continue;
                }
            }

            cursor++;
        }

        return source.Length;
    }

    private static int SkipImplicitExpression(string source, int atIndex)
    {
        int cursor = atIndex + 1;

        while (cursor < source.Length
               && (char.IsLetterOrDigit(source[cursor]) || source[cursor] is '_' or '.'))
        {
            cursor++;
        }

        while (cursor < source.Length && char.IsWhiteSpace(source[cursor]))
        {
            cursor++;
        }

        if (cursor < source.Length && source[cursor] == '(')
        {
            return TestSourceMasker.FindBalancedEnd(source, cursor, '(', ')');
        }

        return cursor;
    }

    private static int FindTagEnd(string source, int index, out bool selfClosing)
    {
        int cursor = index;
        bool lastNonWhitespaceWasSlash = false;

        while (cursor < source.Length)
        {
            char current = source[cursor];

            if (current == '>')
            {
                selfClosing = lastNonWhitespaceWasSlash;
                return cursor;
            }

            if (char.IsWhiteSpace(current))
            {
                cursor++;
                continue;
            }

            if (current is '"' or '\'')
            {
                lastNonWhitespaceWasSlash = false;
                cursor = SkipQuotedAttribute(source, cursor);
                continue;
            }

            if (current == '@' && cursor + 1 < source.Length)
            {
                char next = source[cursor + 1];

                if (next == '(')
                {
                    lastNonWhitespaceWasSlash = false;
                    cursor = TestSourceMasker.FindBalancedEnd(source, cursor + 1, '(', ')');
                    continue;
                }

                if (next == '<')
                {
                    lastNonWhitespaceWasSlash = false;
                    cursor = FindRenderFragmentEnd(source, cursor);
                    continue;
                }

                if (next == '{')
                {
                    lastNonWhitespaceWasSlash = false;
                    int close = FindCodeBlockClose(source, cursor + 1);
                    cursor = close < source.Length ? close + 1 : source.Length;
                    continue;
                }

                if (char.IsLetter(next) || next == '_')
                {
                    lastNonWhitespaceWasSlash = false;
                    cursor = SkipImplicitExpression(source, cursor);
                    continue;
                }
            }

            lastNonWhitespaceWasSlash = current == '/';
            cursor++;
        }

        selfClosing = false;
        return source.Length;
    }

    private static int SkipQuotedAttribute(string source, int startQuoteIndex)
    {
        char quote = source[startQuoteIndex];
        int cursor = startQuoteIndex + 1;

        while (cursor < source.Length)
        {
            char current = source[cursor];

            if (current == quote)
            {
                return cursor + 1;
            }

            if (current == '@' && cursor + 1 < source.Length)
            {
                char next = source[cursor + 1];

                if (next == '(')
                {
                    cursor = TestSourceMasker.FindBalancedEnd(source, cursor + 1, '(', ')');
                    continue;
                }

                if (next == '<')
                {
                    cursor = FindRenderFragmentEnd(source, cursor);
                    continue;
                }

                if (next == '{')
                {
                    int close = FindCodeBlockClose(source, cursor + 1);
                    cursor = close < source.Length ? close + 1 : source.Length;
                    continue;
                }

                if (char.IsLetter(next) || next == '_')
                {
                    cursor = SkipImplicitExpression(source, cursor);
                    continue;
                }
            }

            cursor++;
        }

        return source.Length;
    }

    private static int ReadTagNameEnd(string source, int start)
    {
        int cursor = start;

        while (cursor < source.Length
               && (char.IsLetterOrDigit(source[cursor]) || source[cursor] is '_' or '-' or '.' or ':'))
        {
            cursor++;
        }

        return cursor;
    }

    private static bool IsTagNameStart(char value)
    {
        return char.IsLetter(value) || value == '_' || value == '@';
    }

    private static bool IsVoidTag(string name)
    {
        return name.Equals("area", StringComparison.OrdinalIgnoreCase)
               || name.Equals("base", StringComparison.OrdinalIgnoreCase)
               || name.Equals("br", StringComparison.OrdinalIgnoreCase)
               || name.Equals("col", StringComparison.OrdinalIgnoreCase)
               || name.Equals("embed", StringComparison.OrdinalIgnoreCase)
               || name.Equals("hr", StringComparison.OrdinalIgnoreCase)
               || name.Equals("img", StringComparison.OrdinalIgnoreCase)
               || name.Equals("input", StringComparison.OrdinalIgnoreCase)
               || name.Equals("link", StringComparison.OrdinalIgnoreCase)
               || name.Equals("meta", StringComparison.OrdinalIgnoreCase)
               || name.Equals("param", StringComparison.OrdinalIgnoreCase)
               || name.Equals("source", StringComparison.OrdinalIgnoreCase)
               || name.Equals("track", StringComparison.OrdinalIgnoreCase)
               || name.Equals("wbr", StringComparison.OrdinalIgnoreCase);
    }

    private static int SkipRazorComment(string source, int atIndex)
    {
        return SkipAfter(source, atIndex + 2, "*@");
    }

    private static int SkipAfter(string source, int searchStart, string terminator)
    {
        int found = source.IndexOf(terminator, searchStart, StringComparison.Ordinal);

        return found < 0 ? source.Length : found + terminator.Length;
    }

    private static bool StartsWith(string source, int index, string value)
    {
        return index + value.Length <= source.Length
               && string.CompareOrdinal(source, index, value, 0, value.Length) == 0;
    }
}
