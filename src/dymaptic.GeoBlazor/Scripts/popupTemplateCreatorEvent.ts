import { buildJsPopupTemplateCreatorEventGenerated } from './popupTemplateCreatorEvent.gb';
import { buildDotNetPopupTemplateCreatorEventGenerated } from './popupTemplateCreatorEvent.gb';
import { buildSerializedCallbackArgument } from './geoBlazor';
import type { SerializedReturn } from './serializedReturn';
export function buildJsPopupTemplateCreatorEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsPopupTemplateCreatorEventGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetPopupTemplateCreatorEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetPopupTemplateCreatorEventGenerated(jsObject, layerId, viewId);
}

// The envelope a popup function callback (title, content, or custom-content creator) sends to .NET. The projection
// carries the clicked graphic with its complete geometry, which is far over Blazor Server's 32 KiB receive limit for
// a state outline, so the event crosses as the text-or-stream envelope every generated event uses, never as a bare
// argument. serializeCallbackJson writes the text rather than generateSerializableJson because the latter drops every
// key starting with `_`, and a graphic's attribute names are the application's; it still drops the
// `jsComponentReference` handles the projection carries, which .NET cannot read from text.
export function buildSerializedPopupTemplateCreatorEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): SerializedReturn {
    const dnEvent = buildDotNetPopupTemplateCreatorEvent(jsObject, layerId, viewId);

    return buildSerializedCallbackArgument(dnEvent ?? {});
}
