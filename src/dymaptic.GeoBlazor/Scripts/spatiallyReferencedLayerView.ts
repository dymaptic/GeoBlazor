// override generated code in this file
import SpatiallyReferencedLayerViewGenerated from './spatiallyReferencedLayerView.gb';
import type {SpatiallyReferencedLayerView} from '@arcgis/core/widgets/LayerList/ListItem';

export default class SpatiallyReferencedLayerViewWrapper extends SpatiallyReferencedLayerViewGenerated {

    constructor(component: SpatiallyReferencedLayerView) {
        super(component);
    }

}

export async function buildDotNetSpatiallyReferencedLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSpatiallyReferencedLayerViewGenerated } = await import('./spatiallyReferencedLayerView.gb');
    return await buildDotNetSpatiallyReferencedLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsSpatiallyReferencedLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSpatiallyReferencedLayerViewGenerated } = await import('./spatiallyReferencedLayerView.gb');
    return await buildJsSpatiallyReferencedLayerViewGenerated(dotNetObject, layerId, viewId);
}
