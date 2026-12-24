import { buildJsMeshTextureGenerated } from './meshTexture.gb';
import { buildDotNetMeshTextureGenerated } from './meshTexture.gb';

export function buildDotNetMeshTexture(jsObject: any): any {
    return buildDotNetMeshTextureGenerated(jsObject);
}

export function buildJsMeshTexture(dotNetObject: any): any {
    return buildJsMeshTextureGenerated(dotNetObject);
}
