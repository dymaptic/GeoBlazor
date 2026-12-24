import { buildDotNetOutputConditionJSONGenerated } from './outputConditionJSON.gb';
import { buildJsOutputConditionJSONGenerated } from './outputConditionJSON.gb';

export function buildDotNetOutputConditionJSON(jsObject: any): any {
    return buildDotNetOutputConditionJSONGenerated(jsObject);
}

export function buildJsOutputConditionJSON(dotNetObject: any): any {
    return buildJsOutputConditionJSONGenerated(dotNetObject);
}
