import { buildJsAreasAndLengthsParametersGenerated } from './areasAndLengthsParameters.gb';
import { buildDotNetAreasAndLengthsParametersGenerated } from './areasAndLengthsParameters.gb';

export function buildDotNetAreasAndLengthsParameters(jsObject: any): any {
    return buildDotNetAreasAndLengthsParametersGenerated(jsObject);
}

export function buildJsAreasAndLengthsParameters(dotNetObject: any): any {
    return buildJsAreasAndLengthsParametersGenerated(dotNetObject);
}
