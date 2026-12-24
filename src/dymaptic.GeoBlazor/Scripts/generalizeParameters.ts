import { buildJsGeneralizeParametersGenerated } from './generalizeParameters.gb';
import { buildDotNetGeneralizeParametersGenerated } from './generalizeParameters.gb';

export function buildDotNetGeneralizeParameters(jsObject: any): any {
    return buildDotNetGeneralizeParametersGenerated(jsObject);
}

export function buildJsGeneralizeParameters(dotNetObject: any): any {
    return buildJsGeneralizeParametersGenerated(dotNetObject);
}
