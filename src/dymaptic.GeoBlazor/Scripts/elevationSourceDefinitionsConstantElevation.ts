import { buildDotNetElevationSourceDefinitionsConstantElevationGenerated } from './elevationSourceDefinitionsConstantElevation.gb';
import { buildJsElevationSourceDefinitionsConstantElevationGenerated } from './elevationSourceDefinitionsConstantElevation.gb';

export function buildDotNetElevationSourceDefinitionsConstantElevation(jsObject: any): any {
    return buildDotNetElevationSourceDefinitionsConstantElevationGenerated(jsObject);
}

export function buildJsElevationSourceDefinitionsConstantElevation(dotNetObject: any): any {
    return buildJsElevationSourceDefinitionsConstantElevationGenerated(dotNetObject);
}
