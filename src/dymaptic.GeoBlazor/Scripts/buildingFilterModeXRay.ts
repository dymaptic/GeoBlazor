import { buildDotNetBuildingFilterModeXRayGenerated } from './buildingFilterModeXRay.gb';
import { buildJsBuildingFilterModeXRayGenerated } from './buildingFilterModeXRay.gb';

export function buildDotNetBuildingFilterModeXRay(jsObject: any): any {
    return buildDotNetBuildingFilterModeXRayGenerated(jsObject);
}

export function buildJsBuildingFilterModeXRay(dotNetObject: any): any {
    return buildJsBuildingFilterModeXRayGenerated(dotNetObject);
}
