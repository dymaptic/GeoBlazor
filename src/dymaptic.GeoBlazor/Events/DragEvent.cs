namespace dymaptic.GeoBlazor.Events;

public partial record DragEvent
    : IInteractiveRecord
{
    /// <summary>
    ///     The type of the event. Always <c>"drag"</c>.
    /// </summary>
    public string Type => "drag";

    /// <summary>
    ///     A function that can be called to defer event propagation until the passed in asynchronous function is completed. Calling defer will stall the entire event pipeline and should be used with caution.
    /// </summary>
    public async Task Defer()
    {
        if (CoreJsModule is null)
        {
            return;
        }

        try
        {
            JsComponentReference ??= await CoreJsModule.InvokeAsync<IJSObjectReference?>(
                "getJsComponent", CancellationTokenSource.Token, Id);
        }
        catch (JSException)
        {
            // this is expected if the component is not yet built
        }

        if (JsComponentReference is null)
        {
            return;
        }

        await JsComponentReference.InvokeVoidJsMethod(nameof(Defer), nameof(DragEvent),
            CancellationTokenSource.Token);
    }

    /// <summary>
    ///     Represents the JavaScript component reference.
    /// </summary>
    public IJSObjectReference? JsComponentReference { get; set; }

    /// <summary>
    ///     Allows for transmitting CancellationToken cancel signals to JavaScript.
    /// </summary>
    public AbortManager? AbortManager { get; set; }

    /// <summary>
    ///     A unique Id to identify this record in JavaScript.
    /// </summary>
    public Guid Id { get; set; } = Guid.NewGuid();

    /// <summary>
    ///     Reference to the Core JavaScript module.
    /// </summary>
    public IJSObjectReference? CoreJsModule { get; set; }

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Server mode 
    /// </summary>
    public bool IsServer { get; set; }

    /// <summary>
    ///     Cancellation Token for async methods.
    /// </summary>
    protected readonly CancellationTokenSource CancellationTokenSource = new();
}