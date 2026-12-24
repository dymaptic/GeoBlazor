import { buildDotNetCreateFromGLTFParametersGenerated } from './createFromGLTFParameters.gb';
import { buildJsCreateFromGLTFParametersGenerated } from './createFromGLTFParameters.gb';

export function buildDotNetCreateFromGLTFParameters(jsObject: any): any {
    return buildDotNetCreateFromGLTFParametersGenerated(jsObject);
}

export function buildJsCreateFromGLTFParameters(dotNetObject: any): any {
    return buildJsCreateFromGLTFParametersGenerated(dotNetObject);
}
