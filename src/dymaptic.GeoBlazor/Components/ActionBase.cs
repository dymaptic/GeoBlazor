#pragma warning disable CS0618 // Type or member is obsolete
namespace dymaptic.GeoBlazor.Components;

[JsonConverter(typeof(ActionBaseConverter))]
[ProtobufSerializable]
public abstract partial class ActionBase : IProtobufSerializable<ActionBaseSerializationRecord>
{

    /// <summary>
    ///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.components.actionbase#actionbaseindicator-property">GeoBlazor Docs</a>
    ///     Indicator used for the action.
    ///     default null
    ///     <a target="_blank" href="https://developers.arcgis.com/javascript/latest/api-reference/esri-support-actions-ActionBase.html#indicator">ArcGIS Maps SDK for JavaScript</a>
    /// </summary>
    [ArcGISProperty]
    [Parameter]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public bool? Indicator { get; set; }

    /// <summary>
    ///     The action function to perform on click.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    [Obsolete("Use the \"OnTriggerAction\" EventCallback of the relevant Widget or ViewModel instead.")]
    public Func<Task>? CallbackFunction { get; set; }

    /// <summary>
    ///     Identifies whether the action has a callback function.
    /// </summary>
    public bool HasCallbackFunction => CallbackFunction != null;

    /// <summary>
    ///     Specifies the type of action. Choose between "button" or "toggle".
    /// </summary>
    public abstract string Type { get; }

    /// <inheritdoc />
    public abstract ActionBaseSerializationRecord ToProtobuf();

    /// <summary>
    ///     JS-invokable method for triggering actions.
    /// </summary>
    /// <param name="triggerActionEvent">
    ///     The event that contains the action to be triggered.
    /// </param>
    [JSInvokable]
    [CodeGenerationIgnore]
    public async Task OnJsTriggerAction(PopupTriggerActionEvent triggerActionEvent)
    {
        // Only the legacy per-action CallbackFunction path handles the event here. When the
        // consumer wires the callback on the PopupTemplate (OnTriggerAction) or PopupWidget
        // (OnTriggerActionFunction) instead, CallbackFunction is null - do NOT throw, or the
        // JS trigger-action handler aborts before it can invoke those other callbacks.
        if (CallbackFunction is not null && triggerActionEvent.Action.ActionId == ActionId)
        {
            await CallbackFunction.Invoke();
        }
    }

    /// <summary>
    ///     Asynchronously retrieve the current value of the Indicator property.
    /// </summary>
    public async Task<bool?> GetIndicator()
    {
        if (CoreJsModule is null)
        {
            return Indicator;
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
            return Indicator;
        }

        // get the property value
        bool? result = await JsComponentReference.InvokeJsMethod<bool?>(
            GeoBlazorSerialization.GET_PROPERTY, nameof(ActionBase), View?.QueryResultsMaxSizeLimit,
            CancellationTokenSource.Token, "indicator");
        if (result is not null)
        {
#pragma warning disable BL0005
            Indicator = result;
#pragma warning restore BL0005
            ModifiedParameters[nameof(Indicator)] = Indicator;
        }

        return Indicator;

    }

    /// <summary>
    ///    Asynchronously set the value of the Indicator property after render.
    /// </summary>
    /// <param name="value">
    ///     The value to set.
    /// </param>
    public async Task SetIndicator(bool? value)
    {
#pragma warning disable BL0005
        Indicator = value;
#pragma warning restore BL0005
        ModifiedParameters[nameof(Indicator)] = value;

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

        await CoreJsModule.InvokeVoidAsync("setProperty", CancellationTokenSource.Token,
            JsComponentReference, "indicator", value);

    }
}

internal class ActionBaseConverter : JsonConverter<ActionBase>
{
    public override ActionBase? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        var newOptions = new JsonSerializerOptions(options)
        {
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };
        Utf8JsonReader cloneReader = reader;

        if (JsonSerializer.Deserialize<Dictionary<string, object?>>(ref reader, newOptions) is not
            IDictionary<string, object?> temp)
        {
            return null;
        }

        if (temp.TryGetValue("type", out object? typeValue))
        {
            switch (typeValue?.ToString())
            {
                case "button":
                    return JsonSerializer.Deserialize<ActionButton>(ref cloneReader, newOptions);
                case "toggle":
                    return JsonSerializer.Deserialize<ActionToggle>(ref cloneReader, newOptions);
            }
        }

        return null;
    }

    public override void Write(Utf8JsonWriter writer, ActionBase value, JsonSerializerOptions options)
    {
        JsonSerializer.Serialize(writer, value, typeof(object), options);
    }
}