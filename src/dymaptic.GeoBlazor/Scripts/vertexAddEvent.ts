// override generated code in this file
import VertexAddEventGenerated from './vertexAddEvent.gb';
import type VertexAddEvent from '@arcgis/core/views/draw/VertexAddEvent';

export default class VertexAddEventWrapper extends VertexAddEventGenerated {

    constructor(component: VertexAddEvent) {
        super(component);
    }

}

export async function buildDotNetVertexAddEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVertexAddEventGenerated } = await import('./vertexAddEvent.gb');
    return await buildDotNetVertexAddEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsVertexAddEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVertexAddEventGenerated } = await import('./vertexAddEvent.gb');
    return await buildJsVertexAddEventGenerated(dotNetObject, layerId, viewId);
}
