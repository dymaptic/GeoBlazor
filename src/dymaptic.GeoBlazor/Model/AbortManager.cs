namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     The AbortManager translates a .NET <see cref="CancellationToken" /> into a JavaScript abort signal.
/// </summary>
public class AbortManager : IAsyncDisposable
{
    /// <summary>
    ///     Creates a new AbortManager.
    /// </summary>
    /// <param name="jsRuntime">
    ///     The <see cref="IJSRuntime" /> to use for JavaScript interop.
    /// </param>
    /// <param name="jsModuleManager">
    ///     The <see cref="JsModuleManager" /> to use for JavaScript interop.
    /// </param>
    public AbortManager(IJSRuntime jsRuntime, JsModuleManager jsModuleManager)
    {
        _jsRuntime = jsRuntime;
        _jsModuleManager = jsModuleManager;
    }

    /// <summary>
    ///     Creates a new AbortManager.
    /// </summary>
    /// <param name="jsModule">
    ///     The CoreJsModule to use for JavaScript interop.
    /// </param>
    public AbortManager(IJSObjectReference jsModule)
    {
        _jsModule = jsModule;
    }

    /// <summary>
    ///     Identifies when the AbortManager has been disposed.
    /// </summary>
    public bool Disposed { get; private set; }

    /// <summary>
    ///     Disposes the full AbortManager, and cancels all queries.
    /// </summary>
    public async ValueTask DisposeAsync()
    {
        foreach (Guid controllerId in _controllers.Keys)
        {
            await AbortQuery(controllerId);
        }

        Disposed = true;
    }

    /// <summary>
    ///     Creates a new abort signal for the given <see cref="CancellationToken" />.
    /// </summary>
    /// <remarks>
    ///     Uses of this method should always be followed by <see cref="DisposeAbortController" /> when you are finished with the JavaScript calls.
    /// </remarks>
    /// <param name="cancellationToken">
    ///     The <see cref="CancellationToken" /> to create the abort signal for.
    /// </param>
    public async Task<IJSObjectReference> CreateAbortSignal(CancellationToken cancellationToken)
    {
        if (_jsModule is null)
        {
            _jsModule = await _jsModuleManager!.GetCoreJsModule(_jsRuntime!, cancellationToken);
        }

        AbortManagerResult result = await _jsModule
            .InvokeAsync<AbortManagerResult>("createAbortControllerAndSignal", cancellationToken);
        Guid controllerId = Guid.NewGuid();

        // ReSharper disable once AsyncVoidLambda
        CancellationTokenRegistration registration =
            cancellationToken.Register(async () => await AbortQueries(cancellationToken));

        _controllers[controllerId] = new AbortReferenceRecord(registration, result.AbortControllerRef, result.AbortSignalRef);
        _controllerIdsByToken.GetOrAdd(cancellationToken, _ => new ConcurrentQueue<Guid>()).Enqueue(controllerId);

        if (cancellationToken.IsCancellationRequested)
        {
            await AbortQuery(controllerId);
        }

        return result.AbortSignalRef;
    }

    /// <summary>
    ///     Disposes the signal created for a specific JavaScript call, this should always be called when you are done with the signal.
    /// </summary>
    /// <param name="cancellationToken">
    ///     The <see cref="CancellationToken" /> to abort the query for.
    /// </param>
    public async Task DisposeAbortController(CancellationToken cancellationToken)
    {
        try
        {
            if (_controllerIdsByToken.TryGetValue(cancellationToken, out ConcurrentQueue<Guid>? controllerIds)
                && controllerIds.TryDequeue(out Guid controllerId))
            {
                await DisposeController(controllerId);
            }
        }
        catch
        {
            // Ignore cleanup failures from a disconnected JavaScript runtime.
        }
    }

    private async Task AbortQueries(CancellationToken cancellationToken)
    {
        if (!_controllerIdsByToken.TryGetValue(cancellationToken, out ConcurrentQueue<Guid>? controllerIds))
        {
            return;
        }

        while (controllerIds.TryDequeue(out Guid controllerId))
        {
            await AbortQuery(controllerId);
        }
    }

    private async Task AbortQuery(Guid controllerId)
    {
        if (!_controllers.TryRemove(controllerId, out AbortReferenceRecord? record))
        {
            return;
        }

        try
        {
            // ReSharper disable once MethodSupportsCancellation
            await record.AbortControllerRef.InvokeVoidAsync("abort");
        }
        catch
        {
            // Ignore disconnections while notifying JavaScript of cancellation.
        }

        await DisposeControllerReferences(record);
    }

    private async Task DisposeController(Guid controllerId)
    {
        if (_controllers.TryRemove(controllerId, out AbortReferenceRecord? record))
        {
            await DisposeControllerReferences(record);
        }
    }

    private static async Task DisposeControllerReferences(AbortReferenceRecord record)
    {
        try
        {
            await record.Registration.DisposeAsync();
            await record.AbortControllerRef.DisposeAsync();
            await record.AbortSignalRef.DisposeAsync();
        }
        catch
        {
            // Ignore cleanup errors from a disconnected JavaScript runtime.
        }
    }

    private readonly ConcurrentDictionary<Guid, AbortReferenceRecord> _controllers = new();
    private readonly ConcurrentDictionary<CancellationToken, ConcurrentQueue<Guid>> _controllerIdsByToken = new();
    private readonly IJSRuntime? _jsRuntime;
    private readonly JsModuleManager? _jsModuleManager;

    private IJSObjectReference? _jsModule;

    private record AbortReferenceRecord(
        CancellationTokenRegistration Registration,
        IJSObjectReference AbortControllerRef,
        IJSObjectReference AbortSignalRef);
}

/// <summary>
///     The result of creating an abort controller and signal.
/// </summary>
/// <param name="AbortControllerRef">The JavaScript abort controller.</param>
/// <param name="AbortSignalRef">The JavaScript abort signal.</param>
public record AbortManagerResult(IJSObjectReference AbortControllerRef, IJSObjectReference AbortSignalRef);