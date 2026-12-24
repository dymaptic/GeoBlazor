import { buildJsElevationProfileLineInputGenerated } from './elevationProfileLineInput.gb';
import { buildDotNetElevationProfileLineInputGenerated } from './elevationProfileLineInput.gb';
export function buildDotNetElevationProfileLineInput(jsObject: any): any {
    return buildDotNetElevationProfileLineInputGenerated(jsObject);
}

export function buildJsElevationProfileLineInput(dotNetObject: any): any {
    return buildJsElevationProfileLineInputGenerated(dotNetObject);
}
