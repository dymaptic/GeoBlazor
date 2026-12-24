// override generated code in this file
import VoxelLayerGenerated from './voxelLayer.gb';
import type VoxelLayer from '@arcgis/core/layers/VoxelLayer';

export default class VoxelLayerWrapper extends VoxelLayerGenerated {

    constructor(layer: VoxelLayer) {
        super(layer);
    }

}

export async function buildDotNetVoxelLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVoxelLayerGenerated } = await import('./voxelLayer.gb');
    return await buildDotNetVoxelLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsVoxelLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVoxelLayerGenerated } = await import('./voxelLayer.gb');
    return await buildJsVoxelLayerGenerated(dotNetObject, layerId, viewId);
}
