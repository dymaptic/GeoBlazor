import { buildDotNetQuantizationParametersGenerated } from './quantizationParameters.gb';
import { buildJsQuantizationParametersGenerated } from './quantizationParameters.gb';

export function buildDotNetQuantizationParameters(jsObject: any): any {
    return buildDotNetQuantizationParametersGenerated(jsObject);
}

export function buildJsQuantizationParameters(dotNetObject: any): any {
    return buildJsQuantizationParametersGenerated(dotNetObject);
}
