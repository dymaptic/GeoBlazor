using System.Text;


namespace dymaptic.GeoBlazor.Test.Automation.SourceGeneration;

/// <summary>
///     Rewrites a test source file into a same-length structural view, where everything the C# compiler would
///     ignore — comments, string and character literals, and Razor markup outside a code block — becomes
///     whitespace. Braces and attribute names can then be counted without a value inside a literal, or a
///     commented-out attribute, being mistaken for structure. Line breaks are preserved, so line numbers and offsets
///     still match the original file.
/// </summary>
public static class TestSourceMasker
{
    /// <summary>
    ///     Builds the structural view of <paramref name="source"/>.
    /// </summary>
    /// <param name="source">The file contents.</param>
    /// <param name="isRazor">
    ///     <see langword="true"/> for a <c>.razor</c> file, whose markup stays masked until a Razor code block opens;
    ///     <see langword="false"/> for a C# file, which is code throughout.
    /// </param>
    /// <returns>A string of the same length as <paramref name="source"/>, with non-code characters blanked.</returns>
    public static string Mask(string source, bool isRazor)
    {
        var state = new MaskState(source.Length, isRazor);
        var index = 0;

        while (index < source.Length)
        {
            index = state.InCode
                ? ConsumeCode(source, index, state)
                : ConsumeMarkup(source, index, state);
        }

        return state.ToString();
    }

    private static int ConsumeCode(string source, int index, MaskState state)
    {
        char current = source[index];

        if (current is '\n' or '\r')
        {
            state.AppendCode(current);
            return index + 1;
        }

        if (TryFindCommentEnd(source, index, out int afterComment))
        {
            state.AppendMaskedRange(source, index, afterComment);
            return afterComment;
        }

        if (TryReadLiteralPrefix(source, index, out LiteralPrefix prefix))
        {
            int afterLiteral = FindLiteralEnd(source, index, prefix);
            state.AppendMaskedRange(source, index, afterLiteral);
            return afterLiteral;
        }

        if (current == '\'' && TryFindCharLiteralEnd(source, index, out int afterChar))
        {
            state.AppendMaskedRange(source, index, afterChar);
            return afterChar;
        }

        state.AppendCode(current);

        if (current == '{')
        {
            state.BraceDepth++;
        }
        else if (current == '}')
        {
            state.BraceDepth--;

            if (state.IsRazor && state.BraceDepth <= 0)
            {
                state.BraceDepth = 0;
                state.InCode = false;
            }
        }

        return index + 1;
    }

    private static int ConsumeMarkup(string source, int index, MaskState state)
    {
        char current = source[index];

        if (current != '@')
        {
            state.AppendMasked(current);
            return index + 1;
        }

        int next = index + 1;

        // An escaped at-sign, and a Razor comment, carry no structure.
        if (next < source.Length && source[next] == '@')
        {
            state.AppendMaskedRange(source, index, next + 1);
            return next + 1;
        }

        if (next < source.Length && source[next] == '*')
        {
            int commentEnd = source.IndexOf("*@", next + 1, StringComparison.Ordinal);
            int afterComment = commentEnd < 0 ? source.Length : commentEnd + 2;
            state.AppendMaskedRange(source, index, afterComment);
            return afterComment;
        }

        // A parenthesized expression holds no method declarations, so its whole span stays masked.
        if (next < source.Length && source[next] == '(')
        {
            int afterExpression = FindBalancedEnd(source, next, '(', ')');
            state.AppendMaskedRange(source, index, afterExpression);
            return afterExpression;
        }

        int codeStart = FindRazorCodeStart(source, next);

        if (codeStart >= 0)
        {
            state.AppendMaskedRange(source, index, codeStart);
            state.InCode = true;
            state.BraceDepth = 0;
            return codeStart;
        }

        state.AppendMasked('@');
        return next;
    }

    /// <summary>
    ///     Finds the opening brace of the Razor code block that begins at <paramref name="keywordStart"/>, for
    ///     <c>@{ ... }</c>, <c>@code { ... }</c> and <c>@functions { ... }</c>.
    /// </summary>
    private static int FindRazorCodeStart(string source, int keywordStart)
    {
        if (keywordStart >= source.Length)
        {
            return -1;
        }

        if (source[keywordStart] == '{')
        {
            return keywordStart;
        }

        string[] keywords = ["code", "functions"];

        foreach (string keyword in keywords)
        {
            if (!IsKeywordAt(source, keywordStart, keyword))
            {
                continue;
            }

            int cursor = keywordStart + keyword.Length;

            while (cursor < source.Length && char.IsWhiteSpace(source[cursor]))
            {
                cursor++;
            }

            if (cursor < source.Length && source[cursor] == '{')
            {
                return cursor;
            }
        }

        return -1;
    }

    private static bool IsKeywordAt(string source, int index, string keyword)
    {
        if (index + keyword.Length > source.Length
            || string.CompareOrdinal(source, index, keyword, 0, keyword.Length) != 0)
        {
            return false;
        }

        return index + keyword.Length == source.Length || !IsIdentifierChar(source[index + keyword.Length]);
    }

    private static bool IsIdentifierChar(char value)
    {
        return char.IsLetterOrDigit(value) || value == '_';
    }

    private static bool TryFindCommentEnd(string source, int index, out int end)
    {
        end = index;

        if (index + 1 >= source.Length || source[index] != '/')
        {
            return false;
        }

        switch (source[index + 1])
        {
            case '/':
                int lineEnd = source.IndexOf('\n', index);
                end = lineEnd < 0 ? source.Length : lineEnd;
                return true;

            case '*':
                int commentEnd = source.IndexOf("*/", index + 2, StringComparison.Ordinal);
                end = commentEnd < 0 ? source.Length : commentEnd + 2;
                return true;

            default:
                return false;
        }
    }

    /// <summary>
    ///     Reads a string prefix — <c>"</c>, <c>@"</c>, <c>$"</c>, <c>$@"</c>, <c>@"</c>, and their raw forms with
    ///     three or more quotes — at <paramref name="index"/>.
    /// </summary>
    private static bool TryReadLiteralPrefix(string source, int index, out LiteralPrefix prefix)
    {
        prefix = default;
        int cursor = index;
        int interpolations = 0;
        bool verbatim = false;

        while (cursor < source.Length && source[cursor] is '$' or '@')
        {
            if (source[cursor] == '$')
            {
                interpolations++;
            }
            else if (verbatim)
            {
                return false;
            }
            else
            {
                verbatim = true;
            }

            cursor++;
        }

        if (cursor >= source.Length || source[cursor] != '"')
        {
            return false;
        }

        int quoteCount = CountQuoteRun(source, cursor);

        prefix = new LiteralPrefix(cursor - index, quoteCount, interpolations, verbatim);
        return true;
    }

    private static int CountQuoteRun(string source, int index)
    {
        var cursor = index;

        while (cursor < source.Length && source[cursor] == '"')
        {
            cursor++;
        }

        return cursor - index;
    }

    private static int FindLiteralEnd(string source, int index, LiteralPrefix prefix)
    {
        int contentStart = index + prefix.Length + (prefix.IsRaw ? prefix.QuoteCount : 1);

        return prefix.IsRaw
            ? FindRawStringEnd(source, contentStart, prefix.QuoteCount)
            : FindQuotedStringEnd(source, contentStart, prefix);
    }

    private static int FindRawStringEnd(string source, int contentStart, int quoteCount)
    {
        var cursor = contentStart;

        while (cursor < source.Length)
        {
            if (source[cursor] != '"')
            {
                cursor++;
                continue;
            }

            int run = CountQuoteRun(source, cursor);

            if (run >= quoteCount)
            {
                return cursor + run;
            }

            cursor += run;
        }

        return source.Length;
    }

    private static int FindQuotedStringEnd(string source, int contentStart, LiteralPrefix prefix)
    {
        var cursor = contentStart;

        while (cursor < source.Length)
        {
            char current = source[cursor];

            if (!prefix.Verbatim && current == '\\')
            {
                cursor += 2;
                continue;
            }

            if (!prefix.Verbatim && current == '\n')
            {
                // A regular string cannot span lines, so the literal was never closed; end it here and resynchronize.
                return cursor;
            }

            if (prefix.Verbatim && current == '"' && cursor + 1 < source.Length && source[cursor + 1] == '"')
            {
                cursor += 2;
                continue;
            }

            if (current == '"')
            {
                return cursor + 1;
            }

            if (prefix.Interpolations > 0 && current == '{')
            {
                if (cursor + 1 < source.Length && source[cursor + 1] == '{')
                {
                    cursor += 2;
                    continue;
                }

                cursor = FindInterpolationHoleEnd(source, cursor + 1);
                continue;
            }

            if (prefix.Interpolations > 0 && current == '}' && cursor + 1 < source.Length
                && source[cursor + 1] == '}')
            {
                cursor += 2;
                continue;
            }

            cursor++;
        }

        return source.Length;
    }

    /// <summary>
    ///     Finds the end of an interpolation hole, whose contents are ordinary C# — nested strings, comments and
    ///     braces included.
    /// </summary>
    private static int FindInterpolationHoleEnd(string source, int contentStart)
    {
        var cursor = contentStart;
        var depth = 1;

        while (cursor < source.Length)
        {
            if (TryFindCommentEnd(source, cursor, out int afterComment))
            {
                cursor = afterComment;
                continue;
            }

            if (TryReadLiteralPrefix(source, cursor, out LiteralPrefix nestedPrefix))
            {
                cursor = FindLiteralEnd(source, cursor, nestedPrefix);
                continue;
            }

            // A character literal such as the `'{'` in `$"{'{'}"` holds braces that are data, not structure, so a
            // hole containing one must not count them.
            if (source[cursor] == '\'' && TryFindCharLiteralEnd(source, cursor, out int afterCharLiteral))
            {
                cursor = afterCharLiteral;
                continue;
            }

            switch (source[cursor])
            {
                case '{':
                    depth++;
                    break;

                case '}':
                    depth--;

                    if (depth == 0)
                    {
                        return cursor + 1;
                    }

                    break;
            }

            cursor++;
        }

        return source.Length;
    }

    private static bool TryFindCharLiteralEnd(string source, int index, out int end)
    {
        end = index;
        var cursor = index + 1;
        const int maxCharLiteralWidth = 12;

        while (cursor < source.Length && cursor - index <= maxCharLiteralWidth)
        {
            char current = source[cursor];

            if (current is '\n' or '\r')
            {
                return false;
            }

            if (current == '\\')
            {
                cursor += 2;
                continue;
            }

            if (current == '\'')
            {
                end = cursor + 1;
                return true;
            }

            if (current == '"')
            {
                // An apostrophe with no closing quote before the next literal is prose, not a character literal.
                return false;
            }

            cursor++;
        }

        return false;
    }

    /// <summary>
    ///     Advances past one comment, string literal, or character literal starting at <paramref name="index"/>, if any.
    /// </summary>
    internal static int SkipNonCodeToken(string source, int index, out bool skipped)
    {
        if (TryFindCommentEnd(source, index, out int afterComment))
        {
            skipped = true;
            return afterComment;
        }

        if (TryReadLiteralPrefix(source, index, out LiteralPrefix prefix))
        {
            skipped = true;
            return FindLiteralEnd(source, index, prefix);
        }

        if (source[index] == '\'' && TryFindCharLiteralEnd(source, index, out int afterCharLiteral))
        {
            skipped = true;
            return afterCharLiteral;
        }

        skipped = false;
        return index;
    }

    /// <summary>
    ///     Finds the end of a span opened by <paramref name="open"/> at <paramref name="index"/>, skipping comments,
    ///     literals, and character literals so a bracket inside any of them cannot close it early.
    /// </summary>
    internal static int FindBalancedEnd(string source, int index, char open, char close)
    {
        var cursor = index;
        var depth = 0;

        while (cursor < source.Length)
        {
            if (TryFindCommentEnd(source, cursor, out int afterComment))
            {
                cursor = afterComment;
                continue;
            }

            if (TryReadLiteralPrefix(source, cursor, out LiteralPrefix prefix))
            {
                cursor = FindLiteralEnd(source, cursor, prefix);
                continue;
            }

            char current = source[cursor];

            if (current == '\'' && TryFindCharLiteralEnd(source, cursor, out int afterCharLiteral))
            {
                cursor = afterCharLiteral;
                continue;
            }

            if (current == open)
            {
                depth++;
            }
            else if (current == close)
            {
                depth--;

                if (depth == 0)
                {
                    return cursor + 1;
                }
            }

            cursor++;
        }

        return source.Length;
    }

    private readonly record struct LiteralPrefix(int Length, int QuoteCount, int Interpolations, bool Verbatim)
    {
        public bool IsRaw
        {
            get { return QuoteCount >= 3; }
        }
    }

    private sealed class MaskState
    {
        public MaskState(int length, bool isRazor)
        {
            _mask = new StringBuilder(length, length);
            IsRazor = isRazor;
            InCode = !isRazor;
        }

        public bool InCode { get; set; }

        public bool IsRazor { get; }

        public int BraceDepth { get; set; }

        public void AppendCode(char value)
        {
            _mask.Append(value);
        }

        public void AppendMasked(char value)
        {
            _mask.Append(value is '\n' or '\r' ? value : ' ');
        }

        public void AppendMaskedRange(string source, int start, int end)
        {
            for (int index = start; index < end; index++)
            {
                AppendMasked(source[index]);
            }
        }

        public override string ToString()
        {
            return _mask.ToString();
        }

        private readonly StringBuilder _mask;
    }
}
