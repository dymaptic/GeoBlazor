namespace dymaptic.GeoBlazor.Extensions;

internal static class StringExtensions
{
    public static string ToLowerFirstChar(this string val)
    {
        return string.Create(val.Length, val, (span, txt) =>
        {
            span[0] = char.ToLower(txt[0]);

            for (var i = 1; i < txt.Length; i++)
            {
                span[i] = txt[i];
            }
        });
    }

    public static string ToUpperFirstChar(this string val)
    {
        return string.Create(val.Length, val, (span, txt) =>
        {
            span[0] = char.ToUpper(txt[0]);

            for (var i = 1; i < txt.Length; i++)
            {
                span[i] = txt[i];
            }
        });
    }

    public static string ToKebabCase(this string val)
    {
        bool previousWasDigit = false;
        StringBuilder sb = new();

        for (var i = 0; i < val.Length; i++)
        {
            char c = val[i];

            if (char.IsUpper(c) || char.IsDigit(c))
            {
                if (!previousWasDigit && i > 0)
                {
                    // only add a dash if the previous character was not a digit
                    sb.Append('-');
                }

                sb.Append(char.ToLower(c));
            }
            else
            {
                sb.Append(c);
            }

            previousWasDigit = char.IsDigit(c);
        }

        return sb.ToString();
    }

    public static string KebabToPascalCase(this string val)
    {
        if (val.Length == 0)
        {
            return val;
        }

        if (char.IsDigit(val[0]) && val.Length > 1)
        {
            List<char> numberPrefixChars = [val[0]];
            for (int i = 1; i < val.Length; i++)
            {
                if (char.IsDigit(val[i]))
                {
                    numberPrefixChars.Add(val[i]);
                }
                else
                {
                    break;
                }
            }

            string numWords = NumberToPascalCaseWords(int.Parse(new string(numberPrefixChars.ToArray())));
            string remaining = val.Substring(numberPrefixChars.Count);
            return $"{numWords}{remaining.KebabToPascalCase()}";
        }

        return string.Create(val.Length - val.Count(c => c == '-'), val, (span, txt) =>
        {
            var offset = 0;
            var nextUpper = true;

            for (var i = 0; i < txt.Length; i++)
            {
                char c = txt[i];

                switch (c)
                {
                    case '-':
                        nextUpper = true;
                        offset++;
                        break;
                    case '/': // handle slashes as underscores
                    case '.': // handle dots as underscores
                        span[i - offset] = '_';
                        nextUpper = true;
                        break;
                    default:
                        span[i - offset] = nextUpper ? char.ToUpper(c) : c;
                        nextUpper = char.IsDigit(c); // capitalize after digits
                        break;
                }
            }
        });
    }

    public static string SnakeCaseToDecimalNumber(this string val)
    {
        if (val.Length == 0)
        {
            return val;
        }

        StringBuilder sb = new();
        string[] words = val.Split('_');


        for (int i = 0; i < words.Length; i++)
        {
            string underScoredWord = words[i];

            if (numericGroups.Contains(underScoredWord, StringComparer.OrdinalIgnoreCase)
                || numbers.Contains(underScoredWord, StringComparer.OrdinalIgnoreCase)
                || tens.Contains(underScoredWord, StringComparer.OrdinalIgnoreCase))
            {
                sb.Append(PascalCaseWordToNumber(underScoredWord).ToString());
            }
            else
            {
                sb.Append(underScoredWord);
            }

            if (i < words.Length - 1)
            {
                sb.Append('.');
            }
        }

        return sb.ToString();
    }

    public static string DecimalNumberToSnakeCaseWords(this string val)
    {
        if (val.Length == 0)
        {
            return val;
        }

        string[] units = val.Split('.');
        StringBuilder sb = new();

        for (int i = 0; i < units.Length; i++)
        {
            string unit = units[i];
            string numberWord = NumberToPascalCaseWords(int.Parse(unit));
            sb.Append(numberWord);

            if (i < units.Length - 1)
            {
                sb.Append('_');
            }
        }

        return sb.ToString();
    }

    private static string NumberToPascalCaseWords(int number)
    {
        if (number == 0)
            return "Zero";
        if (number < 0)
            return $"Minus{NumberToPascalCaseWords(Math.Abs(number))}";

        StringBuilder sb = new();

        if (number / 1000000 > 0)
        {
            sb.Append($"{NumberToPascalCaseWords(number / 1000000)}Million");
            number %= 1000000;
        }

        if (number / 1000 > 0)
        {
            sb.Append($"{NumberToPascalCaseWords(number / 1000)}Thousand");
            number %= 1000;
        }

        if (number / 100 > 0)
        {
            sb.Append($"{NumberToPascalCaseWords(number / 100)}Hundred");
            number %= 100;
        }

        if (number > 0)
        {
            if (number < 20)
                sb.Append(numbers[number]);
            else
            {
                sb.Append(tens[number / 10]);
                if (number % 10 > 0)
                    sb.Append($"{numbers[number % 10]}");
            }
        }

        return sb.ToString();
    }

    private static int PascalCaseWordToNumber(string word)
    {
        if (string.IsNullOrEmpty(word) || word == "Zero")
        {
            return 0;
        }

        if (word.StartsWith("Minus", StringComparison.Ordinal))
        {
            return -PascalCaseWordToNumber(word[5..]);
        }

        int result = 0;

        int millionIdx = word.IndexOf("Million", StringComparison.Ordinal);
        if (millionIdx > 0)
        {
            result += PascalCaseWordToNumber(word[..millionIdx]) * 1_000_000;
            word = word[(millionIdx + 7)..];
        }

        int thousandIdx = word.IndexOf("Thousand", StringComparison.Ordinal);
        if (thousandIdx > 0)
        {
            result += PascalCaseWordToNumber(word[..thousandIdx]) * 1_000;
            word = word[(thousandIdx + 8)..];
        }

        int hundredIdx = word.IndexOf("Hundred", StringComparison.Ordinal);
        if (hundredIdx > 0)
        {
            result += PascalCaseWordToNumber(word[..hundredIdx]) * 100;
            word = word[(hundredIdx + 7)..];
        }

        if (word.Length > 0)
        {
            int numIndex = Array.IndexOf(numbers, word);
            if (numIndex > 0)
            {
                result += numIndex;
            }
            else
            {
                for (int i = tens.Length - 1; i >= 2; i--)
                {
                    if (word.StartsWith(tens[i], StringComparison.Ordinal))
                    {
                        result += i * 10;
                        string remainder = word[tens[i].Length..];

                        if (remainder.Length > 0)
                        {
                            int onesIndex = Array.IndexOf(numbers, remainder);
                            if (onesIndex > 0)
                            {
                                result += onesIndex;
                            }
                        }

                        break;
                    }
                }
            }
        }

        return result;
    }

    private static readonly string[] numericGroups =
    [
        "Hundred",
        "Thousand",
        "Million"
    ];

    private static readonly string[] numbers =
    [
        "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen",
        "Eighteen", "Nineteen"
    ];

    private static readonly string[] tens =
        ["Zero", "Ten", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
}