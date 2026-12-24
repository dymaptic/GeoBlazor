import { buildDotNetOutputQuantizationParametersGenerated } from './outputQuantizationParameters.gb';
import { buildJsOutputQuantizationParametersGenerated } from './outputQuantizationParameters.gb';

export function buildDotNetOutputQuantizationParameters(jsObject: any): any {
    return buildDotNetOutputQuantizationParametersGenerated(jsObject);
}

export function buildJsOutputQuantizationParameters(dotNetObject: any): any {
    return buildJsOutputQuantizationParametersGenerated(dotNetObject);
}
