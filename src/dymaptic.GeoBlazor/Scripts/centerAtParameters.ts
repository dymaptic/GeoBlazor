import { buildDotNetCenterAtParametersGenerated } from './centerAtParameters.gb';
import { buildJsCenterAtParametersGenerated } from './centerAtParameters.gb';

export function buildDotNetCenterAtParameters(jsObject: any): any {
    return buildDotNetCenterAtParametersGenerated(jsObject);
}

export function buildJsCenterAtParameters(dotNetObject: any): any {
    return buildJsCenterAtParametersGenerated(dotNetObject);
}
