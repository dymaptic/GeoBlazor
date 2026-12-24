using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Stands in for the browser's JS runtime. Records the last call so a test can assert on it, and can
///     simulate a lost circuit.
/// </summary>
internal class FakeJsRuntime : IJSRuntime
{
    public bool ThrowOnInvoke { get; init; }
    public string? LastIdentifier { get; private set; }
    public object?[]? LastArgs { get; private set; }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
    {
        if (ThrowOnInvoke)
        {
            throw new JSDisconnectedException("circuit lost");
        }

        LastIdentifier = identifier;
        LastArgs = args;

        return ValueTask.FromResult(default(TValue)!);
    }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
        object?[]? args)
    {
        return InvokeAsync<TValue>(identifier, args);
    }
}
