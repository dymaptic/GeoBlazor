// override generated code in this file
import DrawCompleteEventGenerated from './drawCompleteEvent.gb';
import type DrawCompleteEvent from '@arcgis/core/views/draw/DrawCompleteEvent';

export default class DrawCompleteEventWrapper extends DrawCompleteEventGenerated {

    constructor(component: DrawCompleteEvent) {
        super(component);
    }

}

export async function buildDotNetDrawCompleteEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDrawCompleteEventGenerated } = await import('./drawCompleteEvent.gb');
    return await buildDotNetDrawCompleteEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsDrawCompleteEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDrawCompleteEventGenerated } = await import('./drawCompleteEvent.gb');
    return await buildJsDrawCompleteEventGenerated(dotNetObject, layerId, viewId);
}
