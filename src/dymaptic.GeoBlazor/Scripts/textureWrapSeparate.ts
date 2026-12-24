import { buildDotNetTextureWrapSeparateGenerated } from './textureWrapSeparate.gb';
import { buildJsTextureWrapSeparateGenerated } from './textureWrapSeparate.gb';

export function buildDotNetTextureWrapSeparate(jsObject: any): any {
    return buildDotNetTextureWrapSeparateGenerated(jsObject);
}

export function buildJsTextureWrapSeparate(dotNetObject: any): any {
    return buildJsTextureWrapSeparateGenerated(dotNetObject);
}
