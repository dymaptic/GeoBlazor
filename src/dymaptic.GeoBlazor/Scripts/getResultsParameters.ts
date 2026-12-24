import { buildDotNetGetResultsParametersGenerated } from './getResultsParameters.gb';
import { buildJsGetResultsParametersGenerated } from './getResultsParameters.gb';

export function buildDotNetGetResultsParameters(jsObject: any): any {
    return buildDotNetGetResultsParametersGenerated(jsObject);
}

export function buildJsGetResultsParameters(dotNetObject: any): any {
    return buildJsGetResultsParametersGenerated(dotNetObject);
}
