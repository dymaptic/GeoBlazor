using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Symbols;
using Microsoft.JSInterop;
using Microsoft.JSInterop.Infrastructure;
using NSubstitute;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     A readback that reaches a component after DisposeAsync has run still minted and registered ids in JavaScript.
///     Once the component's own entry is gone, the readback can mint a replacement id for the root object too, so the
///     late unwind has to hand that id back along with the nested children's ids.
/// </summary>
[TestClass]
public class LateReadbackUnwindTests
{
    [TestMethod]
    public async Task UnwindsTheReplacementRootIdALateReadbackMinted()
    {
        IJSObjectReference coreJsModule = Substitute.For<IJSObjectReference>();
        var component = new SimpleMarkerSymbol { CoreJsModule = coreJsModule };
        await component.DisposeAsync();
        coreJsModule.ClearReceivedCalls();

        Guid mintedRootId = Guid.NewGuid();
        Guid mintedOutlineId = Guid.NewGuid();
        string readback = $$$"""
            {"type":"simple-marker","id":"{{{mintedRootId}}}",
             "outline":{"type":"simple-line","id":"{{{mintedOutlineId}}}"}}
            """;
        IJSObjectReference lateReference = Substitute.For<IJSObjectReference>();

        MapComponent? result = await component.OnJsComponentCreated(lateReference,
            JSStreamReferenceFactory.Create(readback));

        Assert.IsNull(result, "A disposed component keeps nothing from a late readback.");
        await lateReference.Received(1).DisposeAsync();

        string[] unwoundReadbackIds = InvocationArgs(coreJsModule, "unwindReadbackRegistrations")
            .Select(args => (string[])args[0]!)
            .Single();
        CollectionAssert.AreEquivalent(new[] { mintedRootId.ToString(), mintedOutlineId.ToString() },
            unwoundReadbackIds,
            "The replacement root id and the nested child id go through the minted-only unwind, so an id another "
            + "live component owns is never dropped.");

        object?[] ownUnwind = InvocationArgs(coreJsModule, "unwindMapComponentRegistrations").Single();
        Assert.AreEqual(component.Id.ToString(), ownUnwind[0],
            "The component's own entry, which the readback registered again, is unwound by its own id.");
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
