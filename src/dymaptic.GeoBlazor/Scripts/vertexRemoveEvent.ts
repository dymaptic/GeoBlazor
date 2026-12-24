// override generated code in this file
import VertexRemoveEventGenerated from './vertexRemoveEvent.gb';
import type VertexRemoveEvent from '@arcgis/core/views/draw/VertexRemoveEvent';

export default class VertexRemoveEventWrapper extends VertexRemoveEventGenerated {

    constructor(component: VertexRemoveEvent) {
        super(component);
    }

}

export async function buildDotNetVertexRemoveEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVertexRemoveEventGenerated } = await import('./vertexRemoveEvent.gb');
    return await buildDotNetVertexRemoveEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsVertexRemoveEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVertexRemoveEventGenerated } = await import('./vertexRemoveEvent.gb');
    return await buildJsVertexRemoveEventGenerated(dotNetObject, layerId, viewId);
}
