import { buildJsQueryAssociationsParametersGenerated } from './queryAssociationsParameters.gb';
import { buildDotNetQueryAssociationsParametersGenerated } from './queryAssociationsParameters.gb';
export function buildDotNetQueryAssociationsParameters(jsObject: any): any {
    return buildDotNetQueryAssociationsParametersGenerated(jsObject);
}

export function buildJsQueryAssociationsParameters(dotNetObject: any): any {
    return buildJsQueryAssociationsParametersGenerated(dotNetObject);
}
