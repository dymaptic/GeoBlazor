import { buildDotNetMeshTexturePropertiesGenerated } from './meshTextureProperties.gb';
import { buildJsMeshTexturePropertiesGenerated } from './meshTextureProperties.gb';

export function buildDotNetMeshTextureProperties(jsObject: any): any {
    return buildDotNetMeshTexturePropertiesGenerated(jsObject);
}

export function buildJsMeshTextureProperties(dotNetObject: any): any {
    return buildJsMeshTexturePropertiesGenerated(dotNetObject);
}
