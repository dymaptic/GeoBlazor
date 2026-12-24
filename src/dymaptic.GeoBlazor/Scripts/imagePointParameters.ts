import { buildDotNetImagePointParametersGenerated } from './imagePointParameters.gb';
import { buildJsImagePointParametersGenerated } from './imagePointParameters.gb';
export function buildDotNetImagePointParameters(jsObject: any): any {
    return buildDotNetImagePointParametersGenerated(jsObject);
}

export function buildJsImagePointParameters(dotNetObject: any): any {
    return buildJsImagePointParametersGenerated(dotNetObject);
}
