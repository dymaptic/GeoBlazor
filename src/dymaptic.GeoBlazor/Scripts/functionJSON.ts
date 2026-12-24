import { buildJsFunctionJSONGenerated } from './functionJSON.gb';
import { buildDotNetFunctionJSONGenerated } from './functionJSON.gb';

export function buildDotNetFunctionJSON(jsObject: any): any {
    return buildDotNetFunctionJSONGenerated(jsObject);
}

export function buildJsFunctionJSON(dotNetObject: any): any {
    return buildJsFunctionJSONGenerated(dotNetObject);
}
