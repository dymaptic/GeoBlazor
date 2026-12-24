using System.Reflection;
using System.Text.RegularExpressions;

namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Regression coverage for the observer branch of <c>removeMapComponentObserverAndInterceptor</c> in
///     <c>geoBlazor.ts</c>. That branch disconnects and deletes the observer registered for a
///     component id, and a later build for the same id replaces that registration with its own. Without
///     an ownership check an older, aborted build takes the newer build's observer away, which is the
///     same cleanup gap an earlier fix closed for the log interceptor and the object registries.
/// </summary>
/// <remarks>
///     The behaviour itself is not reachable from this test project: the observer registry lives inside
///     the Core JavaScript bundle, and the sequence this guards needs two interleaved builds for one
///     component id, which the browser suite cannot drive. What is enforced here is that the ownership
///     check survives. <c>geoBlazor.ts</c> is hand-written but is regenerated wholesale alongside
///     generated siblings, so a careless refactor or a regeneration can drop a guard no C# test would
///     otherwise notice. The sequence itself is verified by the manual browser steps recorded on the
///     pull request that added this test.
/// </remarks>
[TestClass]
public sealed partial class MapComponentObserverOwnershipTests
{
    /// <summary>
    ///     The observer branch must remove the registered observer only through the ownership predicate,
    ///     so an older build aborting after a newer one registered its observer leaves that observer
    ///     connected.
    /// </summary>
    [TestMethod]
    public void ObserverRemovalIsGuardedByTheOwnershipPredicate()
    {
        string source = ReadCoreScript();

        Assert.IsTrue(FunctionDeclaration().IsMatch(source),
            "geoBlazor.ts has no removeMapComponentObserverAndInterceptor function, so this guard " +
            "no longer covers the observer unwind. If the function moved, this test needs updating.");
        Assert.IsTrue(GuardedRemoval().IsMatch(source),
            "The observer branch no longer disconnects and deletes the registered observer inside the " +
            "ownsRegisteredObserver guard, so an older build aborting after a newer build installed its " +
            "observer for the same component id takes the newer observer away.");
    }

    /// <summary>
    ///     The ownership decision is the build comparison the pull request quotes in full: the registry
    ///     entry records the build that installed it, and the unwind compares that with the owner's own
    ///     build. A predicate that stops comparing builds, or a registration that stops recording one,
    ///     leaves the guard above vacuous.
    /// </summary>
    [TestMethod]
    public void OwnershipIsDecidedByTheInstallingBuild()
    {
        string source = ReadCoreScript();

        Assert.IsTrue(ExportedPredicate().IsMatch(source),
            "ownsRegisteredObserver is no longer exported. It is the ownership decision the pull " +
            "request quotes in full, and the one part of this fix that can be reasoned about without " +
            "a browser.");
        Assert.IsTrue(BuildComparison().IsMatch(source),
            "ownsRegisteredObserver no longer compares the registry entry's installing build with the " +
            "owner's build, so the ownership check no longer proves anything about the entry.");
        Assert.IsTrue(ObserverRegistration().IsMatch(source),
            "buildView no longer records the installing build alongside the observer it registers, so " +
            "the entry carries nothing for ownsRegisteredObserver to compare.");
    }

    /// <summary>
    ///     The teardown call sites are deliberately outside the ownership rule: a teardown is
    ///     unconditional and removes whatever the id holds, so they are the call sites that must
    ///     keep passing no owner.
    /// </summary>
    [TestMethod]
    public void TheTeardownCallsStillPassNoOwner()
    {
        string source = ReadCoreScript();

        Assert.IsTrue(GraphicTeardownCall().IsMatch(source),
            "The esri.Graphic teardown no longer calls removeMapComponentObserverAndInterceptor with " +
            "the component id alone. A teardown is unconditional, so supplying an owner there would " +
            "leave the observer of an id that is going away registered forever.");
        Assert.IsTrue(DisposalTeardownCall().IsMatch(source),
            "disposeMapComponent no longer calls unwindMapComponentRegistrations with the component " +
            "id alone. A teardown is unconditional, so supplying an owner there would leave the " +
            "observer of an id that is going away registered forever.");
    }

    [GeneratedRegex(@"function\s+removeMapComponentObserverAndInterceptor\s*\(")]
    private static partial Regex FunctionDeclaration();

    [GeneratedRegex(@"if\s*\(\s*ownsRegisteredObserver\s*\(\s*[^,()]+,\s*owner\s*\)\s*\)\s*\{[^{}]*\.observer\.disconnect\s*\(\s*\)[^{}]*delete\s+observers\s*\[[^\]]*\][^{}]*\}")]
    private static partial Regex GuardedRemoval();

    [GeneratedRegex(@"export\s+function\s+ownsRegisteredObserver\s*\(")]
    private static partial Regex ExportedPredicate();

    [GeneratedRegex(@"entry\.build\s*===\s*owner\.build")]
    private static partial Regex BuildComparison();

    [GeneratedRegex(@"observers\s*\[[^\]]+\]\s*=\s*\{\s*observer\s*,\s*build\s*:\s*abortSignal\s*\}")]
    private static partial Regex ObserverRegistration();

    [GeneratedRegex(@"case\s+'esri\.Graphic'\s*:\s*removeMapComponentObserverAndInterceptor\s*\(\s*componentId\s*\)\s*;")]
    private static partial Regex GraphicTeardownCall();

    [GeneratedRegex(@"unwindMapComponentRegistrations\s*\(\s*componentId\s*\)\s*;")]
    private static partial Regex DisposalTeardownCall();

    /// <summary>
    ///     Root of the Core repository, derived from the test assembly location
    ///     (<c>test/&lt;project&gt;/bin/&lt;configuration&gt;/&lt;tfm&gt;</c>).
    /// </summary>
    private static string RepositoryRoot { get; } = Path.GetFullPath(
        Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location!)!, "../../../../../"));

    /// <summary>
    ///     Reads <c>geoBlazor.ts</c>, failing the test with the resolved path when it is missing
    ///     rather than throwing an <see cref="IOException" /> that hides where the lookup went wrong.
    /// </summary>
    private static string ReadCoreScript()
    {
        string path = Path.Combine(RepositoryRoot, "src", "dymaptic.GeoBlazor", "Scripts",
            "geoBlazor.ts");

        if (!File.Exists(path))
        {
            Assert.Fail($"Expected to find 'geoBlazor.ts' at '{path}'. " +
                "If the repository layout changed, update MapComponentObserverOwnershipTests.");
        }

        return File.ReadAllText(path);
    }
}