namespace dymaptic.GeoBlazor.Components.Popups;

[ProtobufSerializable]
public partial class PopupTemplate : IProtobufSerializable<PopupTemplateSerializationRecord>
{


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
        await OnTriggerAction.InvokeAsync(triggerActionEvent);
    }

    /// <summary>
    ///     Event Listener for TriggerAction.
    /// </summary>
    [Parameter]
    [JsonIgnore]
    [CodeGenerationIgnore]
    public EventCallback<PopupTriggerActionEvent> OnTriggerAction { get; set; }

    /// <summary>
    ///     The template for defining and formatting a popup's content, provided as a simple string.
    /// </summary>
    /// <remarks>
    ///     This is a GeoBlazor convenience property (not an ArcGIS property). Setting it assigns the text arm of
    ///     <see cref="Content" />; reading it returns whatever text the consumer set.
    /// </remarks>
    [Parameter]
    [CodeGenerationIgnore]
    public string? StringContent { get; set; }

    /// <summary>
    ///     True when ArcGIS resolves the popup content by calling back into .NET. Read by the JavaScript
    ///     builders, which attach the callback instead of a value.
    /// </summary>
    [CodeGenerationIgnore]
    public bool HasContentFunction => Content?.HasFunction == true;

    /// <summary>
    ///     True when ArcGIS resolves the popup title by calling back into .NET. Read by the JavaScript
    ///     builders, which attach the callback instead of a value.
    /// </summary>
    [CodeGenerationIgnore]
    public bool HasTitleFunction => Title?.HasFunction == true;

    /// <summary>
    ///     JS-invokable method that calls the function arm of <see cref="Content" />, such as one created with
    ///     <see cref="PopupTemplateContent.FromFunction" />. Should not be called by consuming code.
    /// </summary>
    /// <remarks>
    ///     The content union crosses to JavaScript as its arm's value, and for the function arm that value is only
    ///     <c>true</c>, so JavaScript cannot reach the union's own callback. It calls back through this template.
    ///     The event arrives as a <see cref="JsEventArgument" />, because it carries the clicked feature's complete
    ///     geometry, which can be larger than a Blazor Server hub accepts in one message.
    /// </remarks>
    [JSInvokable]
    [CodeGenerationIgnore]
    public async Task<IPopupTemplateContentFunctionValue?> OnJsContentFunction(JsEventArgument jsEventArgument)
    {
        if (IsDisposed || Content?.OnPopupTemplateContentPopupTemplateContentFunction is not { } contentFunction)
        {
            await jsEventArgument.ReleaseAsync();

            return null;
        }

        PopupTemplateCreatorEvent? @event = await PopupCallbackReceiver.ReadAsync(jsEventArgument, this);

        return @event is null ? null : await contentFunction(@event);
    }

    /// <summary>
    ///     JS-invokable method that calls the function arm of <see cref="Title" />, such as one created with
    ///     <see cref="PopupTemplateTitle.FromFunction" />. Should not be called by consuming code.
    /// </summary>
    /// <remarks>
    ///     The title union crosses to JavaScript as its arm's value, and for the function arm that value is only
    ///     <c>true</c>, so JavaScript cannot reach the union's own callback. It calls back through this template.
    ///     The event arrives as a <see cref="JsEventArgument" />, because it carries the clicked feature's complete
    ///     geometry, which can be larger than a Blazor Server hub accepts in one message.
    /// </remarks>
    [JSInvokable]
    [CodeGenerationIgnore]
    public async Task<IPopupTemplateTitleFunctionValue?> OnJsTitleFunction(JsEventArgument jsEventArgument)
    {
        if (IsDisposed || Title?.OnPopupTemplateTitlePopupTemplateTitleFunction is not { } titleFunction)
        {
            await jsEventArgument.ReleaseAsync();

            return null;
        }

        PopupTemplateCreatorEvent? @event = await PopupCallbackReceiver.ReadAsync(jsEventArgument, this);

        return @event is null ? null : await titleFunction(@event);
    }

    /// <summary>
    ///     Adds a popup element to <see cref="Content" />, appending to the elements already there.
    /// </summary>
    public void AddContent(Content content)
    {
        if (Content is null)
        {
            Content = PopupTemplateContent.FromContent(content);
        }
        else
        {
            Content.Add(content);
        }

        ModifiedParameters[nameof(Content)] = Content;
    }

    /// <inheritdoc />
    protected override void OnParametersSet()
    {
        base.OnParametersSet();

        // Map the StringContent convenience (a GeoBlazor-only shortcut) onto the text arm of Content, which is
        // what the interop layer serializes. A [Parameter] must be an auto-property (Blazor analyzer BL0007),
        // so the mapping happens here rather than in the setter. Only populate when the consumer supplied
        // StringContent and did not also provide explicit Content or child content.
        if (!string.IsNullOrEmpty(StringContent) && (Content is null || Content.Contents is null or { Count: 0 }))
        {
            Content = PopupTemplateContent.FromText(StringContent);
        }
    }

    /// <inheritdoc />
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case ActionBase action:
                Actions ??= [];
                Actions = [.. Actions, action];

                break;
            case Content content:
                AddContent(content);

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case ActionBase action:
                Actions = Actions?.Except([action]).ToList();

                break;
            case Content content when Content?.Contents?.Contains(content) == true:
                Content.PopupTemplateContentContentCollection =
                    [.. Content.Contents.Where(c => c != content)];

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    public PopupTemplateSerializationRecord ToProtobuf()
    {
        return new PopupTemplateSerializationRecord(Title?.Text, Content?.ToProtobuf(), OutFields,
            FieldInfos?.Select(f => f.ToProtobuf()),
            ExpressionInfos?.Select(e => e.ToProtobuf()), OverwriteActions,
            ReturnGeometry, Actions?.Select(a => a.ToProtobuf()), Id.ToString(),
            HasTitleFunction, HasContentFunction);
    }
}