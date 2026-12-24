import { buildDotNetBuildingFilterModeSolidGenerated } from './buildingFilterModeSolid.gb';
import { buildJsBuildingFilterModeSolidGenerated } from './buildingFilterModeSolid.gb';

export function buildDotNetBuildingFilterModeSolid(jsObject: any): any {
    return buildDotNetBuildingFilterModeSolidGenerated(jsObject);
}

export function buildJsBuildingFilterModeSolid(dotNetObject: any): any {
    return buildJsBuildingFilterModeSolidGenerated(dotNetObject);
}
