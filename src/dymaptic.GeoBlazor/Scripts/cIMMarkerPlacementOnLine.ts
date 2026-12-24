import { buildJsCIMMarkerPlacementOnLineGenerated } from './cIMMarkerPlacementOnLine.gb';
import { buildDotNetCIMMarkerPlacementOnLineGenerated } from './cIMMarkerPlacementOnLine.gb';

export function buildDotNetCIMMarkerPlacementOnLine(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementOnLineGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementOnLine(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementOnLineGenerated(dotNetObject);
}
