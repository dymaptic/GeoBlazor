import { buildDotNetPointCloudLayerPropertiesGenerated } from './pointCloudLayerProperties.gb';
import { buildJsPointCloudLayerPropertiesGenerated } from './pointCloudLayerProperties.gb';
export function buildDotNetPointCloudLayerProperties(jsObject: any): any {
    return buildDotNetPointCloudLayerPropertiesGenerated(jsObject);
}

export function buildJsPointCloudLayerProperties(dotNetObject: any): any {
    return buildJsPointCloudLayerPropertiesGenerated(dotNetObject);
}
