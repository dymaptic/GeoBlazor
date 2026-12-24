import { buildJsMeshTextureWrapValueGenerated } from './meshTextureWrapValue.gb';
import { buildDotNetMeshTextureWrapValueGenerated } from './meshTextureWrapValue.gb';

export function buildDotNetMeshTextureWrapValue(jsObject: any): any {
    return buildDotNetMeshTextureWrapValueGenerated(jsObject);
}

export function buildJsMeshTextureWrapValue(dotNetObject: any): any {
    return buildJsMeshTextureWrapValueGenerated(dotNetObject);
}
