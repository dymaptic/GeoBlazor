import { buildJsImageBoundaryResultGenerated } from './imageBoundaryResult.gb';
import { buildDotNetImageBoundaryResultGenerated } from './imageBoundaryResult.gb';

export function buildDotNetImageBoundaryResult(jsObject: any): any {
    return buildDotNetImageBoundaryResultGenerated(jsObject);
}

export function buildJsImageBoundaryResult(dotNetObject: any): any {
    return buildJsImageBoundaryResultGenerated(dotNetObject);
}
