import { buildJsCIMMarkerPlacementPolygonCenterGenerated } from './cIMMarkerPlacementPolygonCenter.gb';
import { buildDotNetCIMMarkerPlacementPolygonCenterGenerated } from './cIMMarkerPlacementPolygonCenter.gb';

export function buildDotNetCIMMarkerPlacementPolygonCenter(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementPolygonCenterGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementPolygonCenter(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementPolygonCenterGenerated(dotNetObject);
}
