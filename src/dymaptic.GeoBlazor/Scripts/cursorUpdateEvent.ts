// override generated code in this file
import CursorUpdateEventGenerated from './cursorUpdateEvent.gb';
import type CursorUpdateEvent from '@arcgis/core/views/draw/CursorUpdateEvent';

export default class CursorUpdateEventWrapper extends CursorUpdateEventGenerated {

    constructor(component: CursorUpdateEvent) {
        super(component);
    }

}

export async function buildDotNetCursorUpdateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCursorUpdateEventGenerated } = await import('./cursorUpdateEvent.gb');
    return await buildDotNetCursorUpdateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsCursorUpdateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCursorUpdateEventGenerated } = await import('./cursorUpdateEvent.gb');
    return await buildJsCursorUpdateEventGenerated(dotNetObject, layerId, viewId);
}
