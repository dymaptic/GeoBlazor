import { buildDotNetOutputQuantizationParametersPropertiesGenerated } from './outputQuantizationParametersProperties.gb';
import { buildJsOutputQuantizationParametersPropertiesGenerated } from './outputQuantizationParametersProperties.gb';

export function buildDotNetOutputQuantizationParametersProperties(jsObject: any): any {
    return buildDotNetOutputQuantizationParametersPropertiesGenerated(jsObject);
}

export function buildJsOutputQuantizationParametersProperties(dotNetObject: any): any {
    return buildJsOutputQuantizationParametersPropertiesGenerated(dotNetObject);
}
