import {buildDotNetUpdateEventGenerated} from './updateEvent.gb';
import {buildJsUpdateEventGenerated} from './updateEvent.gb';
import {notifyGraphicsFromJs} from './graphic';

export function buildDotNetUpdateEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    const dotNetUpdateEvent = buildDotNetUpdateEventGenerated(jsObject, layerId, viewId);

    // A completed update reshapes graphics that are already on the layer and already in its C# Graphics. The
    // collection keeps them, but each entry would keep the geometry and symbol it had before the reshape, so
    // re-registering refreshes it in place. Each converted graphic carries the layer it belongs to, which is
    // fresher than the layer id this listener captured when the widget was built.
    if (jsObject?.state === 'complete' && dotNetUpdateEvent?.graphics?.length > 0) {
        notifyGraphicsFromJs(dotNetUpdateEvent.graphics, dotNetUpdateEvent.graphics[0].layerId ?? layerId, viewId);
    }

    return dotNetUpdateEvent;
}

export function buildJsUpdateEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsUpdateEventGenerated(dotNetObject, layerId, viewId);
}
