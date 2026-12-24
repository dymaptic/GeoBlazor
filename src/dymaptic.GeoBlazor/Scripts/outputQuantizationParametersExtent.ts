import { buildDotNetOutputQuantizationParametersExtentGenerated } from './outputQuantizationParametersExtent.gb';
import { buildJsOutputQuantizationParametersExtentGenerated } from './outputQuantizationParametersExtent.gb';

export function buildDotNetOutputQuantizationParametersExtent(jsObject: any): any {
    return buildDotNetOutputQuantizationParametersExtentGenerated(jsObject);
}

export function buildJsOutputQuantizationParametersExtent(dotNetObject: any): any {
    return buildJsOutputQuantizationParametersExtentGenerated(dotNetObject);
}
