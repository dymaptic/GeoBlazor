import { buildJsImageAngleParametersGenerated } from './imageAngleParameters.gb';
import { buildDotNetImageAngleParametersGenerated } from './imageAngleParameters.gb';

export function buildDotNetImageAngleParameters(jsObject: any): any {
    return buildDotNetImageAngleParametersGenerated(jsObject);
}

export function buildJsImageAngleParameters(dotNetObject: any): any {
    return buildJsImageAngleParametersGenerated(dotNetObject);
}
