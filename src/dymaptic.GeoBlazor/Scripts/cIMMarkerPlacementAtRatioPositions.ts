import { buildJsCIMMarkerPlacementAtRatioPositionsGenerated } from './cIMMarkerPlacementAtRatioPositions.gb';
import { buildDotNetCIMMarkerPlacementAtRatioPositionsGenerated } from './cIMMarkerPlacementAtRatioPositions.gb';

export function buildDotNetCIMMarkerPlacementAtRatioPositions(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementAtRatioPositionsGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementAtRatioPositions(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementAtRatioPositionsGenerated(dotNetObject);
}
