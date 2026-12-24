import { buildDotNetQueryCircuitsParametersGenerated } from './queryCircuitsParameters.gb';
import { buildJsQueryCircuitsParametersGenerated } from './queryCircuitsParameters.gb';

export function buildDotNetQueryCircuitsParameters(jsObject: any): any {
    return buildDotNetQueryCircuitsParametersGenerated(jsObject);
}

export function buildJsQueryCircuitsParameters(dotNetObject: any): any {
    return buildJsQueryCircuitsParametersGenerated(dotNetObject);
}
