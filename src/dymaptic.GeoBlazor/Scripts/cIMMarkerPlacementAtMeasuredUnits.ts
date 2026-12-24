import { buildJsCIMMarkerPlacementAtMeasuredUnitsGenerated } from './cIMMarkerPlacementAtMeasuredUnits.gb';
import { buildDotNetCIMMarkerPlacementAtMeasuredUnitsGenerated } from './cIMMarkerPlacementAtMeasuredUnits.gb';

export function buildDotNetCIMMarkerPlacementAtMeasuredUnits(jsObject: any): any {
    return buildDotNetCIMMarkerPlacementAtMeasuredUnitsGenerated(jsObject);
}

export function buildJsCIMMarkerPlacementAtMeasuredUnits(dotNetObject: any): any {
    return buildJsCIMMarkerPlacementAtMeasuredUnitsGenerated(dotNetObject);
}
