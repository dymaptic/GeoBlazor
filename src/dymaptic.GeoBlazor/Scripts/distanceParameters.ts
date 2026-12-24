import { buildJsDistanceParametersGenerated } from './distanceParameters.gb';
import { buildDotNetDistanceParametersGenerated } from './distanceParameters.gb';

export function buildDotNetDistanceParameters(jsObject: any): any {
    return buildDotNetDistanceParametersGenerated(jsObject);
}

export function buildJsDistanceParameters(dotNetObject: any): any {
    return buildJsDistanceParametersGenerated(dotNetObject);
}
