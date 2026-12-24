import { buildDotNetGenerateSymbolParametersGenerated } from './generateSymbolParameters.gb';
import { buildJsGenerateSymbolParametersGenerated } from './generateSymbolParameters.gb';

export function buildDotNetGenerateSymbolParameters(jsObject: any): any {
    return buildDotNetGenerateSymbolParametersGenerated(jsObject);
}

export function buildJsGenerateSymbolParameters(dotNetObject: any): any {
    return buildJsGenerateSymbolParametersGenerated(dotNetObject);
}
