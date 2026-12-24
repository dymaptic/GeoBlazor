import { buildDotNetElevationSourceGenerated } from './elevationSource.gb';
import { buildJsElevationSourceGenerated } from './elevationSource.gb';

export function buildDotNetElevationSource(jsObject: any): any {
    return buildDotNetElevationSourceGenerated(jsObject);
}

export function buildJsElevationSource(dotNetObject: any): any {
    return buildJsElevationSourceGenerated(dotNetObject);
}
