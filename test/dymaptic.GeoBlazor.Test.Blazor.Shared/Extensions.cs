using System.Text.RegularExpressions;


namespace dymaptic.GeoBlazor.Test.Blazor.Shared;

public static class Extensions
{
    public static string CamelCaseToSpaces(string input)
    {
        input = input.Replace("_", "");

        return Regex.Replace(input, "(?<!^)([A-Z][a-z]|(?<=[a-z])[A-Z])", " $1");
    }
}