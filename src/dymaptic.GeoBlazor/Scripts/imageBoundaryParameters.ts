import { buildJsImageBoundaryParametersGenerated } from './imageBoundaryParameters.gb';
import { buildDotNetImageBoundaryParametersGenerated } from './imageBoundaryParameters.gb';

export function buildDotNetImageBoundaryParameters(jsObject: any): any {
    return buildDotNetImageBoundaryParametersGenerated(jsObject);
}

export function buildJsImageBoundaryParameters(dotNetObject: any): any {
    return buildJsImageBoundaryParametersGenerated(dotNetObject);
}
