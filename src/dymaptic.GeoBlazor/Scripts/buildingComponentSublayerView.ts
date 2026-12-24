import BuildingComponentSublayerViewGenerated from './buildingComponentSublayerView.gb';
// override generated code in this file
import type BuildingComponentSublayerView from '@arcgis/core/views/layers/BuildingComponentSublayerView';

export async function buildDotNetBuildingComponentSublayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingComponentSublayerViewGenerated } = await import('./buildingComponentSublayerView.gb');
    return await buildDotNetBuildingComponentSublayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsBuildingComponentSublayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingComponentSublayerViewGenerated } = await import('./buildingComponentSublayerView.gb');
    return await buildJsBuildingComponentSublayerViewGenerated(dotNetObject, layerId, viewId);
}

export default class BuildingComponentSublayerViewWrapper extends BuildingComponentSublayerViewGenerated {

    constructor(component: BuildingComponentSublayerView) {
        super(component);
    }
    
}
