import { buildDotNetScaleParametersGenerated } from './scaleParameters.gb';
import { buildJsScaleParametersGenerated } from './scaleParameters.gb';

export function buildDotNetScaleParameters(jsObject: any): any {
    return buildDotNetScaleParametersGenerated(jsObject);
}

export function buildJsScaleParameters(dotNetObject: any): any {
    return buildJsScaleParametersGenerated(dotNetObject);
}
