import { buildJsImageAreaParametersGenerated } from './imageAreaParameters.gb';
import { buildDotNetImageAreaParametersGenerated } from './imageAreaParameters.gb';
export function buildDotNetImageAreaParameters(jsObject: any): any {
    return buildDotNetImageAreaParametersGenerated(jsObject);
}

export function buildJsImageAreaParameters(dotNetObject: any): any {
    return buildJsImageAreaParametersGenerated(dotNetObject);
}
