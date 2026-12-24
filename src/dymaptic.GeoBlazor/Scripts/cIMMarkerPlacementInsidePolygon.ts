import { buildJsCIMMarkerPlacementInsidePolygonGenerated } from './cIMMarkerPlacementInsidePolygon.gb';
import { buildDotNetCIMMarkerPlacementInsidePolygonGenerated } from './cIMMarkerPlacementInsidePolygon.gb';

export function buildDotNetCIMMarkerPlacementInsidePolygon(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementInsidePolygonGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementInsidePolygon(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementInsidePolygonGenerated(dotNetObject);
}
