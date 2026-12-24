import { buildDotNetIntegratedMeshLayerPropertiesGenerated } from './integratedMeshLayerProperties.gb';
import { buildJsIntegratedMeshLayerPropertiesGenerated } from './integratedMeshLayerProperties.gb';

export function buildDotNetIntegratedMeshLayerProperties(jsObject: any): any {
    return buildDotNetIntegratedMeshLayerPropertiesGenerated(jsObject);
}

export function buildJsIntegratedMeshLayerProperties(dotNetObject: any): any {
    return buildJsIntegratedMeshLayerPropertiesGenerated(dotNetObject);
}
