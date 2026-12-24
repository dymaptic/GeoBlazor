import { buildDotNetRotateParametersGenerated } from './rotateParameters.gb';
import { buildJsRotateParametersGenerated } from './rotateParameters.gb';

export function buildDotNetRotateParameters(jsObject: any): any {
    return buildDotNetRotateParametersGenerated(jsObject);
}

export function buildJsRotateParameters(dotNetObject: any): any {
    return buildJsRotateParametersGenerated(dotNetObject);
}
