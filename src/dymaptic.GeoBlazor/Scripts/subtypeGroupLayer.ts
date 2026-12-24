// override generated code in this file
import SubtypeGroupLayerGenerated from './subtypeGroupLayer.gb';
import type SubtypeGroupLayer from '@arcgis/core/layers/SubtypeGroupLayer';

export default class SubtypeGroupLayerWrapper extends SubtypeGroupLayerGenerated {

    constructor(layer: SubtypeGroupLayer) {
        super(layer);
    }

}

export async function buildDotNetSubtypeGroupLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeGroupLayerGenerated } = await import('./subtypeGroupLayer.gb');
    return await buildDotNetSubtypeGroupLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeGroupLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypeGroupLayerGenerated } = await import('./subtypeGroupLayer.gb');
    return await buildJsSubtypeGroupLayerGenerated(dotNetObject, layerId, viewId);
}
