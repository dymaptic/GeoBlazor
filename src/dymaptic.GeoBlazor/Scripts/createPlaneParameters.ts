import { buildDotNetCreatePlaneParametersGenerated } from './createPlaneParameters.gb';
import { buildJsCreatePlaneParametersGenerated } from './createPlaneParameters.gb';

export function buildDotNetCreatePlaneParameters(jsObject: any): any {
    return buildDotNetCreatePlaneParametersGenerated(jsObject);
}

export function buildJsCreatePlaneParameters(dotNetObject: any): any {
    return buildJsCreatePlaneParametersGenerated(dotNetObject);
}
