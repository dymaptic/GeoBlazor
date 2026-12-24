import { buildJsCIMMarkerPlacementOnVerticesGenerated } from './cIMMarkerPlacementOnVertices.gb';
import { buildDotNetCIMMarkerPlacementOnVerticesGenerated } from './cIMMarkerPlacementOnVertices.gb';

export function buildDotNetCIMMarkerPlacementOnVertices(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementOnVerticesGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementOnVertices(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementOnVerticesGenerated(dotNetObject);
}
