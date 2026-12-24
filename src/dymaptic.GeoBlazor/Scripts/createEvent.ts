import {buildDotNetCreateEventGenerated} from './createEvent.gb';
import {buildJsCreateEventGenerated} from './createEvent.gb';
import {graphicGeometryIsStale, refreshReportedGraphic, unreportGraphic} from './graphic';
import {hasValue} from './geoBlazor';

export function buildDotNetCreateEvent(jsObject: any, layerId: string | null, viewId: string | null): any {
    const dotNetCreateEvent = buildDotNetCreateEventGenerated(jsObject, layerId, viewId);

    // A create arrives several times per draw: start, then active for every vertex, then complete, and only the
    // completing state carries the finished shape. C# hears about the graphic on its first readback, which is the
    // start state, where the graphic has no geometry yet, and that first report is never repeated. So the completing
    // state re-sends whatever C# holds an older shape for.
    //
    // This belongs here rather than in the widget wrapper because this function serves both the Sketch widget and the
    // SketchViewModel, and the SketchViewModel has no wrapper listener of its own to send anything.
    if (jsObject?.state === 'complete'
        && hasValue(dotNetCreateEvent?.graphic)
        && hasValue(jsObject?.graphic)
        && graphicGeometryIsStale(jsObject.graphic)) {
        refreshReportedGraphic(dotNetCreateEvent.graphic, jsObject.graphic,
            dotNetCreateEvent.graphic.layerId ?? layerId, viewId);
    }

    // A canceled draw never adds its graphic to the layer, but the start-state readback already put it in the layer's
    // C# Graphics, so take it back out.
    if (jsObject?.state === 'cancel' && hasValue(jsObject?.graphic)) {
        unreportGraphic(jsObject.graphic, dotNetCreateEvent?.graphic?.layerId ?? layerId, viewId);
    }

    return dotNetCreateEvent;
}

export function buildJsCreateEvent(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsCreateEventGenerated(dotNetObject, layerId, viewId);
}
