// override generated code in this file
import VoxelVolumeGenerated from './voxelVolume.gb';
import type VoxelVolume from '@arcgis/core/layers/voxel/VoxelVolume';

export default class VoxelVolumeWrapper extends VoxelVolumeGenerated {

    constructor(component: VoxelVolume) {
        super(component);
    }

}

export async function buildDotNetVoxelVolume(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVoxelVolumeGenerated } = await import('./voxelVolume.gb');
    return await buildDotNetVoxelVolumeGenerated(jsObject, layerId, viewId);
}

export async function buildJsVoxelVolume(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVoxelVolumeGenerated } = await import('./voxelVolume.gb');
    return await buildJsVoxelVolumeGenerated(dotNetObject, layerId, viewId);
}
