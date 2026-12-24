import { buildDotNetMeshPropertiesGenerated } from './meshProperties.gb';
import { buildJsMeshPropertiesGenerated } from './meshProperties.gb';

export function buildDotNetMeshProperties(jsObject: any): any {
    return buildDotNetMeshPropertiesGenerated(jsObject);
}

export function buildJsMeshProperties(dotNetObject: any): any {
    return buildJsMeshPropertiesGenerated(dotNetObject);
}
