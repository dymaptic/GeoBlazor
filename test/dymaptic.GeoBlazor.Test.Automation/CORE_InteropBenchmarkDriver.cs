using Microsoft.Playwright;
using System.Text.Json.Nodes;


namespace dymaptic.GeoBlazor.Test.Automation;

/// <summary>
///     Drives the interop benchmark page (<c>/interop-bench</c>, in <c>dymaptic.GeoBlazor.Test.Blazor.Shared</c>)
///     and writes the numbers it reports to a file, so the event-transport decision in
///     <c>Plans/2026-11-24-interop-optimization-plan.md</c> rests on a measurement instead of an estimate.
/// </summary>
/// <remarks>
///     This is a Playwright test rather than one of the harness's page tests because the result is a table of
///     milliseconds, not a pass or fail, and because the benchmark has to be able to fail loudly when the app or
///     the browser cannot answer at all. It carries <c>AutomationExclude</c> so an unattended run never pays
///     minutes of wall time for it; that category is also what selects it deliberately, because the harness
///     composes its test filter with the category exclusion unless the filter names the category.
///     <para>
///         The class name starts with <c>CORE_</c> because that is the prefix the harness's filter accounting
///         recognizes as a web test, so <c>--filter "TestCategory=AutomationExclude"</c> selects it. It is not
///         generated; the generated <c>CORE_</c> classes are the page wrappers.
///     </para>
///     <para>
///         One run measures one hosting mode. Run it once with <c>--render-mode Server</c> and once with
///         <c>--render-mode WebAssembly</c> to reproduce the two tables the findings published.
///     </para>
///     <para>
///         Scope the run to this driver with
///         <c>--filter "FullyQualifiedName~InteropBenchmarkDriver&TestCategory~AutomationExclude"</c>. The name
///         part must not carry the class's <c>CORE_</c> prefix: <c>TestConfig</c> builds its accounting records
///         from <c>TestName()</c>, which drops everything in a class name up to the last underscore, so
///         <c>FullyQualifiedName~CORE_InteropBenchmarkDriver</c> matches nothing and the run aborts with "No
///         tests found to run" even though the test host has discovered the test.
///     </para>
///     <para>
///         The Server lane has no text column for a payload above the host's text threshold: Server refuses a
///         message above its SignalR receive limit, and the library streams anything above that threshold by
///         design, so measuring the text path there would report the failure of a path the product does not take.
///         Such a row carries <c>textSkipped</c> in the results and prints as <c>n/a</c> in the table. The test web
///         app keeps SignalR's default receive limit deliberately: an over-limit message anywhere in the suite is
///         a library defect, and raising the limit app-wide would hide it.</para>
/// </remarks>
[TestClass]
[TestCategory("AutomationExclude")]
public class CORE_InteropBenchmarkDriver : GeoBlazorTestClass
{
    /// <summary>
    ///     Runs the benchmark in the render mode the harness was launched with and writes
    ///     <c>interop-benchmark-{mode}.json</c> beside the other run artifacts.
    /// </summary>
    [TestMethod]
    public async Task InteropBenchmarkReportsEventArgumentTransportCosts()
    {
        string mode = RenderModeName();

        TimeSpan navigationTimeout = TimeSpan.FromMinutes(2);
        TimeSpan runTimeout = TimeSpan.FromMinutes(ReadOption("INTEROP_BENCHMARK_TIMEOUT_MINUTES", 20));

        IPage page = await OpenAppPageAsync($"/interop-bench?renderMode={mode}", navigationTimeout);

        try
        {
            page.SetDefaultTimeout((float)runTimeout.TotalMilliseconds);

            await page.Locator("[data-testid='bench-done']").WaitForAsync(new LocatorWaitForOptions
            {
                State = WaitForSelectorState.Visible,
                Timeout = (float)runTimeout.TotalMilliseconds
            });

            ILocator error = page.Locator("[data-testid='bench-error']");

            if (await error.CountAsync() > 0)
            {
                Assert.Fail($"The benchmark page reported an error: {await error.First.InnerTextAsync()}");
            }

            string json = (await page.Locator("[data-testid='bench-results']").TextContentAsync()) ?? string.Empty;

            Assert.IsFalse(string.IsNullOrWhiteSpace(json), "The benchmark page finished without writing its results.");

            JsonArray rows = JsonNode.Parse(json)?["results"]?.AsArray() ?? [];

            Assert.IsGreaterThan(0, rows.Count,
                "The benchmark page finished without measuring a single payload.");

            string path = await WriteResultsAsync(mode, json);

            Console.WriteLine($"Interop benchmark results for {mode} written to {path}");
            Console.WriteLine(BuildTable(rows));
            Trace.WriteLine($"Interop benchmark results for {mode} written to {path}", ProcessName.WEB_TEST);
            Trace.WriteLine(BuildTable(rows), ProcessName.WEB_TEST);
        }
        finally
        {
            await page.CloseAsync();
        }
    }

    /// <summary>
    ///     The render mode the harness launched, read without <c>Enum.ToString</c> for the same reason
    ///     <see cref="GeoBlazorTestClass" /> avoids it: enum name metadata in this process is unreliable.
    /// </summary>
    private static string RenderModeName()
    {
        return TestConfig.RenderMode switch
        {
            BlazorMode.Server => nameof(BlazorMode.Server),
            BlazorMode.WebAssembly => nameof(BlazorMode.WebAssembly),
            BlazorMode.Hybrid => nameof(BlazorMode.Hybrid),
            _ => nameof(BlazorMode.Server)
        };
    }

    /// <summary>
    ///     Writes the page's own results JSON to a file named for the mode, under
    ///     <c>INTEROP_BENCHMARK_OUT</c> when that is set and the run's log folder otherwise. Returns the path.
    /// </summary>
    private static async Task<string> WriteResultsAsync(string mode, string json)
    {
        string directory = Environment.GetEnvironmentVariable("INTEROP_BENCHMARK_OUT")
            ?? Path.Combine(TestConfig.ProjectFolder, "logs");

        Directory.CreateDirectory(directory);

        string path = Path.Combine(directory, $"interop-benchmark-{mode.ToLowerInvariant()}.json");
        await File.WriteAllTextAsync(path, json);

        return path;
    }

    /// <summary>
    ///     The results as a Markdown table, so the comparison can be read in the run log without opening the file.
    /// </summary>
    private static string BuildTable(JsonArray rows)
    {
        StringBuilder table = new();

        table.AppendLine("| Payload | JSON bytes | Stream ms | Text ms | Text minus stream |");
        table.AppendLine("|---|---|---|---|---|");

        foreach (JsonNode? row in rows)
        {
            if (row is null) continue;

            double stream = row["streamMedianMs"]?.GetValue<double>() ?? 0;
            string? skipped = row["textSkipped"]?.GetValue<string>();

            if (skipped is not null)
            {
                // A payload above the host's text threshold never crosses as text, so it has no text cost and no
                // difference to report. Printing a zero there would read as a measurement.
                table.AppendLine($"| {row["name"]} | {row["bytes"]} | {stream:F3} | n/a | {skipped} |");

                continue;
            }

            double text = row["textMedianMs"]?.GetValue<double>() ?? 0;

            table.AppendLine($"| {row["name"]} | {row["bytes"]} | {stream:F3} | {text:F3} | {text - stream:+0.000;-0.000} |");
        }

        return table.ToString();
    }

    private static int ReadOption(string name, int fallback)
    {
        return int.TryParse(Environment.GetEnvironmentVariable(name), out int parsed) && (parsed > 0)
            ? parsed
            : fallback;
    }
}
