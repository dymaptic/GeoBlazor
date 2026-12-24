import { buildDotNetSlicePlaneGenerated } from './slicePlane.gb';
import { buildJsSlicePlaneGenerated } from './slicePlane.gb';

export function buildDotNetSlicePlane(jsObject: any): any {
    return buildDotNetSlicePlaneGenerated(jsObject);
}

export function buildJsSlicePlane(dotNetObject: any): any {
    return buildJsSlicePlaneGenerated(dotNetObject);
}
