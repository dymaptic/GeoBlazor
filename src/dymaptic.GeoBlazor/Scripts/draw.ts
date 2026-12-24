// override generated code in this file
import DrawGenerated from './draw.gb';
import type Draw from '@arcgis/core/views/draw/Draw';

export default class DrawWrapper extends DrawGenerated {

    constructor(component: Draw) {
        super(component);
    }

}

export async function buildDotNetDraw(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetDrawGenerated } = await import('./draw.gb');
    return await buildDotNetDrawGenerated(jsObject, layerId, viewId);
}

export async function buildJsDraw(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsDrawGenerated } = await import('./draw.gb');
    return await buildJsDrawGenerated(dotNetObject, layerId, viewId);
}
