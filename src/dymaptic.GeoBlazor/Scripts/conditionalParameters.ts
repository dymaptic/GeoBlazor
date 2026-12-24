import { buildJsConditionalParametersGenerated } from './conditionalParameters.gb';
import { buildDotNetConditionalParametersGenerated } from './conditionalParameters.gb';
export function buildDotNetConditionalParameters(jsObject: any): any {
    return buildDotNetConditionalParametersGenerated(jsObject);
}

export function buildJsConditionalParameters(dotNetObject: any): any {
    return buildJsConditionalParametersGenerated(dotNetObject);
}
