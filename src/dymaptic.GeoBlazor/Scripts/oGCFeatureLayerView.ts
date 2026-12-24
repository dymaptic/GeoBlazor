// override generated code in this file
import OGCFeatureLayerViewGenerated from './oGCFeatureLayerView.gb';
import type OGCFeatureLayerView from '@arcgis/core/views/layers/OGCFeatureLayerView';

export default class OGCFeatureLayerViewWrapper extends OGCFeatureLayerViewGenerated {

    constructor(component: OGCFeatureLayerView) {
        super(component);
    }    
}

export async function buildJsOGCFeatureLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOGCFeatureLayerViewGenerated } = await import('./oGCFeatureLayerView.gb');
    return await buildJsOGCFeatureLayerViewGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetOGCFeatureLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOGCFeatureLayerViewGenerated } = await import('./oGCFeatureLayerView.gb');
    return await buildDotNetOGCFeatureLayerViewGenerated(jsObject, layerId, viewId);
}
