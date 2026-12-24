using Microsoft.JSInterop;


namespace dymaptic.GeoBlazor.Test.Package;

/// <summary>
///     A JS runtime that answers every call with a default value. Registration and resolution never reach a browser.
/// </summary>
internal sealed class StubJsRuntime : IJSRuntime
{
    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
    {
        return ValueTask.FromResult(default(TValue)!);
    }

    public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken,
        object?[]? args)
    {
        return ValueTask.FromResult(default(TValue)!);
    }
}
