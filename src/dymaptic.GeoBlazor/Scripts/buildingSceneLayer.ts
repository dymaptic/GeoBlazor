// override generated code in this file
import BuildingSceneLayerGenerated from './buildingSceneLayer.gb';
import type BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer';

export default class BuildingSceneLayerWrapper extends BuildingSceneLayerGenerated {

    constructor(layer: BuildingSceneLayer) {
        super(layer);
    }

}

export async function buildDotNetBuildingSceneLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingSceneLayerGenerated } = await import('./buildingSceneLayer.gb');
    return await buildDotNetBuildingSceneLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsBuildingSceneLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingSceneLayerGenerated } = await import('./buildingSceneLayer.gb');
    return await buildJsBuildingSceneLayerGenerated(dotNetObject, layerId, viewId);
}
