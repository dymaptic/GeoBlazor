import { buildJsMeshTextureDataGenerated } from './meshTextureData.gb';
import { buildDotNetMeshTextureDataGenerated } from './meshTextureData.gb';

export function buildDotNetMeshTextureData(jsObject: any): any {
    return buildDotNetMeshTextureDataGenerated(jsObject);
}

export function buildJsMeshTextureData(dotNetObject: any): any {
    return buildJsMeshTextureDataGenerated(dotNetObject);
}
