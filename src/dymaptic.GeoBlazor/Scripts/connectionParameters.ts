import { buildDotNetConnectionParametersGenerated } from './connectionParameters.gb';
import { buildJsConnectionParametersGenerated } from './connectionParameters.gb';

export function buildDotNetConnectionParameters(jsObject: any): any {
    return buildDotNetConnectionParametersGenerated(jsObject);
}

export function buildJsConnectionParameters(dotNetObject: any): any {
    return buildJsConnectionParametersGenerated(dotNetObject);
}
