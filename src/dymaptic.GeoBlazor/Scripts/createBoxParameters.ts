import { buildDotNetCreateBoxParametersGenerated } from './createBoxParameters.gb';
import { buildJsCreateBoxParametersGenerated } from './createBoxParameters.gb';

export function buildDotNetCreateBoxParameters(jsObject: any): any {
    return buildDotNetCreateBoxParametersGenerated(jsObject);
}

export function buildJsCreateBoxParameters(dotNetObject: any): any {
    return buildJsCreateBoxParametersGenerated(dotNetObject);
}
