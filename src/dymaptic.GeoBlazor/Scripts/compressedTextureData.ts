import { buildJsCompressedTextureDataGenerated } from './compressedTextureData.gb';
import { buildDotNetCompressedTextureDataGenerated } from './compressedTextureData.gb';

export function buildDotNetCompressedTextureData(jsObject: any): any {
    return buildDotNetCompressedTextureDataGenerated(jsObject);
}

export function buildJsCompressedTextureData(dotNetObject: any): any {
    return buildJsCompressedTextureDataGenerated(dotNetObject);
}
