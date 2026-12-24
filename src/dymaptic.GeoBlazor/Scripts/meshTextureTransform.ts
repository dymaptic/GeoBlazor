import { buildDotNetMeshTextureTransformGenerated } from './meshTextureTransform.gb';
import { buildJsMeshTextureTransformGenerated } from './meshTextureTransform.gb';

export function buildJsMeshTextureTransform(dotNetObject: any): any {
    return buildJsMeshTextureTransformGenerated(dotNetObject);
}

export function buildDotNetMeshTextureTransform(jsObject: any): any {
    return buildDotNetMeshTextureTransformGenerated(jsObject);
}
