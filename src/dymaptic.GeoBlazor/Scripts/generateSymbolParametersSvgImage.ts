import { buildDotNetGenerateSymbolParametersSvgImageGenerated } from './generateSymbolParametersSvgImage.gb';
import { buildJsGenerateSymbolParametersSvgImageGenerated } from './generateSymbolParametersSvgImage.gb';

export function buildDotNetGenerateSymbolParametersSvgImage(jsObject: any): any {
    return buildDotNetGenerateSymbolParametersSvgImageGenerated(jsObject);
}

export function buildJsGenerateSymbolParametersSvgImage(dotNetObject: any): any {
    return buildJsGenerateSymbolParametersSvgImageGenerated(dotNetObject);
}
