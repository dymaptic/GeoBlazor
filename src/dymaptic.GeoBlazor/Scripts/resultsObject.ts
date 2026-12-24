import { buildJsResultsObjectGenerated } from './resultsObject.gb';
import { buildDotNetResultsObjectGenerated } from './resultsObject.gb';

export function buildDotNetResultsObject(jsObject: any): any {
    return buildDotNetResultsObjectGenerated(jsObject);
}

export function buildJsResultsObject(dotNetObject: any): any {
    return buildJsResultsObjectGenerated(dotNetObject);
}
