import { buildDotNetCreateCylinderParametersGenerated } from './createCylinderParameters.gb';
import { buildJsCreateCylinderParametersGenerated } from './createCylinderParameters.gb';

export function buildDotNetCreateCylinderParameters(jsObject: any): any {
    return buildDotNetCreateCylinderParametersGenerated(jsObject);
}

export function buildJsCreateCylinderParameters(dotNetObject: any): any {
    return buildJsCreateCylinderParametersGenerated(dotNetObject);
}
