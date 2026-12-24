import { buildJsCIMMarkerPlacementAtExtremitiesGenerated } from './cIMMarkerPlacementAtExtremities.gb';
import { buildDotNetCIMMarkerPlacementAtExtremitiesGenerated } from './cIMMarkerPlacementAtExtremities.gb';

export function buildDotNetCIMMarkerPlacementAtExtremities(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementAtExtremitiesGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementAtExtremities(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementAtExtremitiesGenerated(dotNetObject);
}
