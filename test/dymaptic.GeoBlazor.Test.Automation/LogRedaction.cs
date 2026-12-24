using System.Text.RegularExpressions;

namespace dymaptic.GeoBlazor.Test.Automation;

/// <summary>
///     Removes credentials from text before it reaches <c>test-run.log</c>. CI uploads that log as an artifact, and
///     GitHub masks secrets only in console output, not inside artifact files. Failing ArcGIS requests are logged with
///     their full URL, which carries the API key as <c>token=</c>.
/// </summary>
public static partial class LogRedaction
{
    public const string Placeholder = "[REDACTED]";

    public static string Redact(string message)
    {
        if (string.IsNullOrEmpty(message))
        {
            return message;
        }

        string redacted = CredentialQueryParameter().Replace(message, $"$1{Placeholder}");

        foreach (string secret in SecretValues)
        {
            redacted = redacted.Replace(secret, Placeholder, StringComparison.Ordinal);
        }

        return redacted;
    }

    // The literal values catch a key logged outside a query string. Short values are skipped so a placeholder
    // setting cannot blank out ordinary words in the log.
    private static readonly string[] SecretValues = new[] { "ARCGIS_API_KEY", "ArcGISApiKey", "GEOBLAZOR_LICENSE_KEY" }
        .Select(Environment.GetEnvironmentVariable)
        .Where(value => value is { Length: >= 16 })
        .Select(value => value!)
        .Distinct()
        .ToArray();

    [GeneratedRegex(@"(?i)(\b(?:token|api[_-]?key|access_token)=)[^&\s""'\]]+")]
    private static partial Regex CredentialQueryParameter();
}
