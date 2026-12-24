import { buildJsElevationProfileLineGroundGenerated } from './elevationProfileLineGround.gb';
import { buildDotNetElevationProfileLineGroundGenerated } from './elevationProfileLineGround.gb';
export function buildDotNetElevationProfileLineGround(jsObject: any): any {
    return buildDotNetElevationProfileLineGroundGenerated(jsObject);
}

export function buildJsElevationProfileLineGround(dotNetObject: any): any {
    return buildJsElevationProfileLineGroundGenerated(dotNetObject);
}
