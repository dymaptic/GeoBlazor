import { buildDotNetElevationProfileDisplayUnitsGenerated } from './elevationProfileDisplayUnits.gb';
import { buildJsElevationProfileDisplayUnitsGenerated } from './elevationProfileDisplayUnits.gb';

export function buildDotNetElevationProfileDisplayUnits(jsObject: any): any {
    return buildDotNetElevationProfileDisplayUnitsGenerated(jsObject);
}

export function buildJsElevationProfileDisplayUnits(dotNetObject: any): any {
    return buildJsElevationProfileDisplayUnitsGenerated(dotNetObject);
}
