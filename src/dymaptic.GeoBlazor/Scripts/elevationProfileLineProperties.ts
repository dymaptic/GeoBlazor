import { buildDotNetElevationProfileLinePropertiesGenerated } from './elevationProfileLineProperties.gb';
import { buildJsElevationProfileLinePropertiesGenerated } from './elevationProfileLineProperties.gb';

export function buildDotNetElevationProfileLineProperties(jsObject: any): any {
    return buildDotNetElevationProfileLinePropertiesGenerated(jsObject);
}

export function buildJsElevationProfileLineProperties(dotNetObject: any): any {
    return buildJsElevationProfileLinePropertiesGenerated(dotNetObject);
}
