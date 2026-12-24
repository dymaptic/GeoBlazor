import { buildDotNetICIMMarkerPlacementGenerated } from './iCIMMarkerPlacement.gb';
import { buildJsICIMMarkerPlacementGenerated } from './iCIMMarkerPlacement.gb';

export function buildDotNetICIMMarkerPlacement(jsObject: any): any {
    return buildDotNetICIMMarkerPlacementGenerated(jsObject);
}

export function buildJsICIMMarkerPlacement(dotNetObject: any): any {
    return buildJsICIMMarkerPlacementGenerated(dotNetObject);
}
