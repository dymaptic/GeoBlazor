import { buildDotNetImageDistanceParametersGenerated } from './imageDistanceParameters.gb';
import { buildJsImageDistanceParametersGenerated } from './imageDistanceParameters.gb';
export function buildDotNetImageDistanceParameters(jsObject: any): any {
    return buildDotNetImageDistanceParametersGenerated(jsObject);
}

export function buildJsImageDistanceParameters(dotNetObject: any): any {
    return buildJsImageDistanceParametersGenerated(dotNetObject);
}
