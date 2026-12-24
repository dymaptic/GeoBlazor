import PointCloudLayerViewGenerated from './pointCloudLayerView.gb';
// override generated code in this file
import type { PointCloudLayerView } from '@arcgis/core/views/layers/PointCloudLayerView';

export async function buildJsPointCloudLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointCloudLayerViewGenerated } = await import('./pointCloudLayerView.gb');
    return await buildJsPointCloudLayerViewGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetPointCloudLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointCloudLayerViewGenerated } = await import('./pointCloudLayerView.gb');
    return await buildDotNetPointCloudLayerViewGenerated(jsObject, layerId, viewId);
}

export default class PointCloudLayerViewWrapper extends PointCloudLayerViewGenerated {

    constructor(component: PointCloudLayerView) {
        super(component);
    }
    
}
