import {buildDotNetDeleteEventGenerated} from './deleteEvent.gb';
import {buildJsDeleteEventGenerated} from './deleteEvent.gb';
import {notifyGraphicsRemovedFromJs} from './graphic';

export function buildDotNetDeleteEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    const dotNetDeleteEvent = buildDotNetDeleteEventGenerated(jsObject, layerId, viewId);

    // The graphics leave the layer in JavaScript only. Without this the layer's C# Graphics keeps reporting them,
    // which is the mirror image of the created graphic that never arrived.
    if (dotNetDeleteEvent?.graphics?.length > 0) {
        notifyGraphicsRemovedFromJs(dotNetDeleteEvent.graphics.map((graphic: any) => graphic.id),
            dotNetDeleteEvent.graphics[0].layerId ?? layerId, viewId);
    }

    return dotNetDeleteEvent;
}

export function buildJsDeleteEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsDeleteEventGenerated(dotNetObject, layerId, viewId);
}
