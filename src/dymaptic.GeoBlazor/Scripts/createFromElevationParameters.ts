import { buildDotNetCreateFromElevationParametersGenerated } from './createFromElevationParameters.gb';
import { buildJsCreateFromElevationParametersGenerated } from './createFromElevationParameters.gb';

export function buildDotNetCreateFromElevationParameters(jsObject: any): any {
    return buildDotNetCreateFromElevationParametersGenerated(jsObject);
}

export function buildJsCreateFromElevationParameters(dotNetObject: any): any {
    return buildJsCreateFromElevationParametersGenerated(dotNetObject);
}
