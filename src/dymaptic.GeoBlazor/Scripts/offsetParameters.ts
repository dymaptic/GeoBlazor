import { buildJsOffsetParametersGenerated } from './offsetParameters.gb';
import { buildDotNetOffsetParametersGenerated } from './offsetParameters.gb';

export function buildDotNetOffsetParameters(jsObject: any): any {
    return buildDotNetOffsetParametersGenerated(jsObject);
}

export function buildJsOffsetParameters(dotNetObject: any): any {
    return buildJsOffsetParametersGenerated(dotNetObject);
}
