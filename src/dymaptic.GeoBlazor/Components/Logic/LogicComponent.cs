using System.Runtime.CompilerServices;


namespace dymaptic.GeoBlazor.Components.Logic;

/// <summary>
///     A base class for non-map components, such as GeometryEngine, Projection, etc.
/// </summary>
[CodeGenerationIgnore]
public abstract class LogicComponent(
    IAppValidator appValidator,
    IJSRuntime jsRuntime,
    JsModuleManager jsModuleManager,
    AuthenticationManager authenticationManager)
{
    /// <summary>
    ///     The maximum size of query results that will be returned in a stream. Note that setting this to a smaller value
    ///     might create errors in query returns. Defaults to <see cref="JsSyncManager.DefaultMaxPayloadSize" />, read when
    ///     the component is constructed.
    /// </summary>
    [Parameter]
    public long QueryResultsMaxSizeLimit { get; set; } = JsSyncManager.DefaultMaxPayloadSize;

    /// <summary>
    ///     The name of the logic component.
    /// </summary>
    protected abstract string ComponentName { get; }

    /// <summary>
    ///     A JavaScript Module reference to the component's JS file.
    /// </summary>
    protected IJSObjectReference? Component { get; set; }

    /// <summary>
    ///     A .NET Object reference to this class for use in JavaScript.
    /// </summary>
    [JsonConverter(typeof(DotNetObjectReferenceJsonConverter))]
    protected DotNetObjectReference<LogicComponent> DotNetComponentReference => DotNetObjectReference.Create(this);

    /// <summary>
    ///     Boolean flag to identify if GeoBlazor is running in Blazor Server mode
    /// </summary>
    protected bool IsServer => jsRuntime.GetType().Name.Contains("Remote");

    /// <summary>
    ///     The AuthenticationManager instance.
    /// </summary>
    protected AuthenticationManager AuthenticationManager => authenticationManager;

    /// <summary>
    ///     The AbortManager instance, which can be used to manage and cancel ongoing JS calls.
    /// </summary>
    protected AbortManager? AbortManager { get; set; }

    /// <summary>
    ///     The JavaScript module reference for the core GeoBlazor JS file, which contains shared functions used across multiple logic components.
    /// </summary>
    protected IJSObjectReference? CoreJsModule { get; set; }

    /// <summary>
    ///     A JavaScript invokable method that returns a JS Error and converts it to an Exception.
    /// </summary>
    /// <param name="error">
    ///     The original JavaScript error.
    /// </param>
    /// <exception cref="JavascriptException">
    ///     The converted error to exception.
    /// </exception>
    [JSInvokable]
    public void OnJavascriptError(JavascriptError error)
    {
        var exception = new JavascriptException(error);

        throw exception;
    }

    /// <summary>
    ///     Initializes the JavaScript reference component, if not already initialized.
    /// </summary>
    /// <param name="cancellationToken">
    ///     A cancellation token that can be used by other objects or threads to receive notice of cancellation.
    /// </param>
    public virtual async Task Initialize(CancellationToken cancellationToken = default)
    {
        if (!_validated)
        {
            await appValidator.ValidateLicense();
            _validated = true;
        }

        await authenticationManager.Initialize();

        CoreJsModule ??= await jsModuleManager.GetCoreJsModule(jsRuntime, cancellationToken);

        Component ??= await jsModuleManager.GetLogicComponent(jsRuntime, ComponentName, cancellationToken);
    }

    /// <summary>
    ///     Convenience method to invoke a JS function from the .NET logic component class.
    /// </summary>
    /// <param name="className">
    ///     The name of the calling class.
    /// </param>
    /// <param name="method">
    ///     The name of the JS function to call.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    /// <param name="parameters">
    ///     The collection of parameters to pass to the JS call.
    /// </param>
    protected internal virtual async Task InvokeVoidAsync(string className, [CallerMemberName] string method = "",
        CancellationToken cancellationToken = default, params object?[] parameters)
    {
        await Initialize(cancellationToken);

        await Component!.InvokeVoidJsMethod(method, className, cancellationToken, parameters);
    }

    /// <summary>
    ///     Convenience method to invoke a JS function from the .NET logic component class.
    /// </summary>
    /// <param name="method">
    ///     The name of the JS function to call.
    /// </param>
    /// <param name="className">
    ///     The name of the calling class.
    /// </param>
    /// <param name="maxAllowedSize">
    ///     The maximum size of query results that will be returned in a stream.
    /// </param>
    /// <param name="cancellationToken">
    ///     The CancellationToken to cancel an asynchronous operation.
    /// </param>
    /// <param name="parameters">
    ///     The collection of parameters to pass to the JS call.
    /// </param>
    protected internal virtual async Task<T> InvokeAsync<T>(string className, [CallerMemberName] string method = "",
        long? maxAllowedSize = null, CancellationToken cancellationToken = default, params object?[] parameters)
    {
        await Initialize(cancellationToken);

        return await Component!.InvokeJsMethod<T>(method, className, maxAllowedSize, cancellationToken,
            parameters);
    }

    private bool _validated;
}