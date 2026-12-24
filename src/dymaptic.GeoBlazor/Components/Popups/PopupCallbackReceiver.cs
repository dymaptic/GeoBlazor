using dymaptic.GeoBlazor.Events;
using dymaptic.GeoBlazor.Serialization;


namespace dymaptic.GeoBlazor.Components.Popups;

/// <summary>
///     The .NET half of the transport a popup function callback (title, content, or custom-content creator) uses to
///     receive the clicked feature. The JavaScript half sends the event as a <see cref="JsEventArgument" />, so a
///     state-sized polygon crosses as a stream instead of overrunning Blazor Server's receive limit.
/// </summary>
internal static class PopupCallbackReceiver
{
    /// <summary>
    ///     Reads the event and gives its graphic the references JSON deserialization cannot carry: the module,
    ///     the view, the owning component, and the layer.
    /// </summary>
    /// <param name="argument">What JavaScript sent for this invocation.</param>
    /// <param name="owner">The popup template or custom content whose callback is running.</param>
    /// <returns>The restored event, or null when the argument carried no payload.</returns>
    internal static async Task<PopupTemplateCreatorEvent?> ReadAsync(JsEventArgument argument, MapComponent owner)
    {
        PopupTemplateCreatorEvent? @event = await argument.ReadValueAsync<PopupTemplateCreatorEvent>();

        // the payload is JSON-deserialized and carries no GeoBlazor references
        @event?.Graphic?.UpdateGeoBlazorReferences(owner.CoreJsModule!, owner.View, owner, owner.Layer);

        return @event;
    }
}
