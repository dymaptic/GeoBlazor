import { buildDotNetImageGPSInfoParametersPropertiesGenerated } from './imageGPSInfoParametersProperties.gb';
import { buildJsImageGPSInfoParametersPropertiesGenerated } from './imageGPSInfoParametersProperties.gb';

export function buildDotNetImageGPSInfoParametersProperties(jsObject: any): any {
    return buildDotNetImageGPSInfoParametersPropertiesGenerated(jsObject);
}

export function buildJsImageGPSInfoParametersProperties(dotNetObject: any): any {
    return buildJsImageGPSInfoParametersPropertiesGenerated(dotNetObject);
}
