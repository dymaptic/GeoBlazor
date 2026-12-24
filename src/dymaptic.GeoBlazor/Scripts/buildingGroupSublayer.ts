import BuildingGroupSublayerGenerated from './buildingGroupSublayer.gb';
// override generated code in this file
import type BuildingGroupSublayer from '@arcgis/core/layers/buildingSublayers/BuildingGroupSublayer';

export async function buildJsBuildingGroupSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingGroupSublayerGenerated } = await import('./buildingGroupSublayer.gb');
    return await buildJsBuildingGroupSublayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetBuildingGroupSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingGroupSublayerGenerated } = await import('./buildingGroupSublayer.gb');
    return await buildDotNetBuildingGroupSublayerGenerated(jsObject, layerId, viewId);
}

export default class BuildingGroupSublayerWrapper extends BuildingGroupSublayerGenerated {

    constructor(component: BuildingGroupSublayer) {
        super(component);
    }
    
}
