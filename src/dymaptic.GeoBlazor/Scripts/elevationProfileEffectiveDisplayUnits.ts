import { buildDotNetElevationProfileEffectiveDisplayUnitsGenerated } from './elevationProfileEffectiveDisplayUnits.gb';
import { buildJsElevationProfileEffectiveDisplayUnitsGenerated } from './elevationProfileEffectiveDisplayUnits.gb';

export function buildDotNetElevationProfileEffectiveDisplayUnits(jsObject: any): any {
    return buildDotNetElevationProfileEffectiveDisplayUnitsGenerated(jsObject);
}

export function buildJsElevationProfileEffectiveDisplayUnits(dotNetObject: any): any {
    return buildJsElevationProfileEffectiveDisplayUnitsGenerated(dotNetObject);
}
