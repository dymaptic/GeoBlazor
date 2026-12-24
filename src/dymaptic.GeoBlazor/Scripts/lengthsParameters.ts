import { buildJsLengthsParametersGenerated } from './lengthsParameters.gb';
import { buildDotNetLengthsParametersGenerated } from './lengthsParameters.gb';

export function buildDotNetLengthsParameters(jsObject: any): any {
    return buildDotNetLengthsParametersGenerated(jsObject);
}

export function buildJsLengthsParameters(dotNetObject: any): any {
    return buildJsLengthsParametersGenerated(dotNetObject);
}
