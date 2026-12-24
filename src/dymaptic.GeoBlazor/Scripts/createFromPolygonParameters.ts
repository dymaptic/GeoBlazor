import { buildJsCreateFromPolygonParametersGenerated } from './createFromPolygonParameters.gb';
import { buildDotNetCreateFromPolygonParametersGenerated } from './createFromPolygonParameters.gb';

export function buildDotNetCreateFromPolygonParameters(jsObject: any): any {
    return buildDotNetCreateFromPolygonParametersGenerated(jsObject);
}

export function buildJsCreateFromPolygonParameters(dotNetObject: any): any {
    return buildJsCreateFromPolygonParametersGenerated(dotNetObject);
}
