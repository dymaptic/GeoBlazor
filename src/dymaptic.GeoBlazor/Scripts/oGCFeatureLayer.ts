// override generated code in this file
import OGCFeatureLayerGenerated from './oGCFeatureLayer.gb';
import type OGCFeatureLayer from '@arcgis/core/layers/OGCFeatureLayer';

export default class OGCFeatureLayerWrapper extends OGCFeatureLayerGenerated {

    constructor(layer: OGCFeatureLayer) {
        super(layer);
    }

}

export async function buildDotNetOGCFeatureLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOGCFeatureLayerGenerated } = await import('./oGCFeatureLayer.gb');
    return await buildDotNetOGCFeatureLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsOGCFeatureLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOGCFeatureLayerGenerated } = await import('./oGCFeatureLayer.gb');
    return await buildJsOGCFeatureLayerGenerated(dotNetObject, layerId, viewId);
}
