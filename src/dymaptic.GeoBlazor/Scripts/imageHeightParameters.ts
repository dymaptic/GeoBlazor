import { buildDotNetImageHeightParametersGenerated } from './imageHeightParameters.gb';
import { buildJsImageHeightParametersGenerated } from './imageHeightParameters.gb';
export function buildDotNetImageHeightParameters(jsObject: any): any {
    return buildDotNetImageHeightParametersGenerated(jsObject);
}

export function buildJsImageHeightParameters(dotNetObject: any): any {
    return buildJsImageHeightParametersGenerated(dotNetObject);
}
