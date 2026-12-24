using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Symbols;
using Microsoft.JSInterop;
using NSubstitute;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     JavaScript keeps the reference count for a readback minted id, so .NET has to report the component that holds
///     the id after a readback and name that component when it disposes.
/// </summary>
[TestClass]
public class ReadbackReferenceCountTests
{
    [TestMethod]
    public async Task RetainsTheReadbackChildrenItHoldsAndReleasesThemByNameOnDispose()
    {
        IJSObjectReference coreJsModule = Substitute.For<IJSObjectReference>();
        var component = new SimpleMarkerSymbol { CoreJsModule = coreJsModule };
        Guid outlineId = Guid.NewGuid();
        string readback = $$$"""
            {"type":"simple-marker","id":"{{{component.Id}}}",
             "outline":{"type":"simple-line","id":"{{{outlineId}}}"}}
            """;
        IJSObjectReference reference = Substitute.For<IJSObjectReference>();

        await component.OnJsComponentCreated(reference, JSStreamReferenceFactory.Create(readback));

        object?[] retainArgs = InvocationArgs(coreJsModule, "retainReadbackRegistrations").Single();
        Assert.AreEqual(component.Id.ToString(), retainArgs[0],
            "The retainer is the component whose readback received the child id.");
        CollectionAssert.AreEquivalent(new[] { outlineId.ToString() }, (string[])retainArgs[1]!,
            "Every readback child id recorded on this component is reported as held by it.");

        await component.DisposeAsync();

        object?[] unwindArgs = InvocationArgs(coreJsModule, "unwindReadbackRegistrations").Single();
        CollectionAssert.AreEquivalent(new[] { outlineId.ToString() }, (string[])unwindArgs[0]!,
            "The component releases the child id it retained.");
        Assert.AreEqual(component.Id.ToString(), unwindArgs[1],
            "The release names this component so JavaScript can keep the id while another holder remains.");
    }

    private static List<object?[]> InvocationArgs(IJSObjectReference module, string identifier)
    {
        return module.ReceivedCalls()
            .Where(call => call.GetMethodInfo().Name == nameof(IJSObjectReference.InvokeAsync)
                && call.GetArguments()[0] as string == identifier)
            .Select(call => (object?[])call.GetArguments()[^1]!)
            .ToList();
    }
}
