import { buildDotNetCreateSphereParametersGenerated } from './createSphereParameters.gb';
import { buildJsCreateSphereParametersGenerated } from './createSphereParameters.gb';

export function buildDotNetCreateSphereParameters(jsObject: any): any {
    return buildDotNetCreateSphereParametersGenerated(jsObject);
}

export function buildJsCreateSphereParameters(dotNetObject: any): any {
    return buildJsCreateSphereParametersGenerated(dotNetObject);
}
