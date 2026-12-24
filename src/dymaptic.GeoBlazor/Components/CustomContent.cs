namespace dymaptic.GeoBlazor.Components;

[ProtobufSerializable]
public partial class CustomContent
{
    /// <summary>
    ///     The GeoBlazor Id of a <see cref="Widget" /> declared as a child of this content, when one was.
    /// </summary>
    /// <remarks>
    ///     ArcGIS documents <c>CustomContent.creator</c> as returning a string, an <c>HTMLElement</c>, a
    ///     <see cref="Widget" />, or a promise, but its TypeScript declarations omit the widget arm. The runtime
    ///     honors it, so GeoBlazor carries the widget's Id here and the JavaScript side hands ArcGIS the widget
    ///     itself, falling back to its rendered element. This property is a GeoBlazor extension, not an ArcGIS
    ///     property.
    /// </remarks>
    [CodeGenerationIgnore]
    public Guid? CreatorWidgetId { get; set; }

    /// <summary>
    ///     JS-invokable method that calls the function arm of <see cref="Creator" />. Should not be called by
    ///     consuming code.
    /// </summary>
    /// <remarks>
    ///     The creator union crosses to JavaScript as its arm's value, and for the function arm that value is only
    ///     <c>true</c>, so JavaScript cannot reach the union's own callback. It calls back through this component.
    ///     The event arrives as a <see cref="JsEventArgument" />, because it carries the clicked feature's complete
    ///     geometry, which can be larger than a Blazor Server hub accepts in one message.
    /// </remarks>
    [JSInvokable]
    [CodeGenerationIgnore]
    public async Task<IPopupTemplateContentCreatorFunctionValue?> OnJsCreatorFunction(
        JsEventArgument jsEventArgument)
    {
        if (IsDisposed
            || Creator?.OnPopupTemplateContentCreatorPopupTemplateContentCreatorFunction is not { } creatorFunction)
        {
            await jsEventArgument.ReleaseAsync();

            return null;
        }

        PopupTemplateCreatorEvent? @event = await PopupCallbackReceiver.ReadAsync(jsEventArgument, this);

        return @event is null ? null : await creatorFunction(@event);
    }

    /// <inheritdoc />
    public ContentSerializationRecord ToProtobuf()
    {
        return new ContentSerializationRecord(Id.ToString(), Type.ToWireValue())
        {
            OutFields = OutFields?.ToArray(),
            Creator = CreatorToProtobuf()
        };
    }

    /// <summary>
    ///     Registers a <see cref="Widget" /> child as this content's creator. ArcGIS accepts a widget returned
    ///     from a creator function, so a declared widget child is the markup form of the same thing; the
    ///     JavaScript builder resolves <see cref="CreatorWidgetId" /> to the widget.
    /// </summary>
    [CodeGenerationIgnore]
    public override async Task RegisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Widget widget:
                CreatorWidgetId = widget.Id;
                Creator = null;
                ModifiedParameters[nameof(CreatorWidgetId)] = CreatorWidgetId;

                break;
            default:
                await base.RegisterChildComponent(child);

                break;
        }
    }

    /// <inheritdoc />
    [CodeGenerationIgnore]
    public override async Task UnregisterChildComponent(MapComponent child)
    {
        switch (child)
        {
            case Widget widget when CreatorWidgetId == widget.Id:
                CreatorWidgetId = null;
                ModifiedParameters[nameof(CreatorWidgetId)] = CreatorWidgetId;

                break;
            default:
                await base.UnregisterChildComponent(child);

                break;
        }
    }

    // Flattens the Creator union for the wire. The protobuf path is the only way content reaches JS
    // (PopupTemplate.ToProtobuf -> ContentSerializationRecord), and ContentSerializationRecord carried no
    // Creator at all, so every CustomContent arrived with `creator` undefined and rendered nothing.
    private PopupTemplateContentSerializationRecord? CreatorToProtobuf()
    {
        if (Creator is null)
        {
            return null;
        }

        return new PopupTemplateContentSerializationRecord(null, Creator.HasFunction)
        {
            ElementReferenceId = Creator.PopupTemplateContentCreatorElementReference?.Id,
            ContentString = Creator.Created,
            WidgetId = CreatorWidgetId?.ToString()
        };
    }
}