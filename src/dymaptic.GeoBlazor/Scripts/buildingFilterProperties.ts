import { buildDotNetBuildingFilterPropertiesGenerated } from './buildingFilterProperties.gb';
import { buildJsBuildingFilterPropertiesGenerated } from './buildingFilterProperties.gb';

export function buildDotNetBuildingFilterProperties(jsObject: any): any {
    return buildDotNetBuildingFilterPropertiesGenerated(jsObject);
}

export function buildJsBuildingFilterProperties(dotNetObject: any): any {
    return buildJsBuildingFilterPropertiesGenerated(dotNetObject);
}
