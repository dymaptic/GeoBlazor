import BuildingSceneLayerViewGenerated from './buildingSceneLayerView.gb';
// override generated code in this file
import type BuildingSceneLayerView from '@arcgis/core/views/layers/BuildingSceneLayerView';

export async function buildDotNetBuildingSceneLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingSceneLayerViewGenerated } = await import('./buildingSceneLayerView.gb');
    return await buildDotNetBuildingSceneLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsBuildingSceneLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingSceneLayerViewGenerated } = await import('./buildingSceneLayerView.gb');
    return await buildJsBuildingSceneLayerViewGenerated(dotNetObject, layerId, viewId);
}

export default class BuildingSceneLayerViewWrapper extends BuildingSceneLayerViewGenerated {

    constructor(component: BuildingSceneLayerView) {
        super(component);
    }
    
}
