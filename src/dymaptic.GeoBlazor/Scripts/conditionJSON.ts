import { buildDotNetConditionJSONGenerated } from './conditionJSON.gb';
import { buildJsConditionJSONGenerated } from './conditionJSON.gb';

export function buildDotNetConditionJSON(jsObject: any): any {
    return buildDotNetConditionJSONGenerated(jsObject);
}

export function buildJsConditionJSON(dotNetObject: any): any {
    return buildJsConditionJSONGenerated(dotNetObject);
}
