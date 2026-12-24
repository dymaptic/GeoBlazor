import { buildDotNetArrayVariableGenerated } from './arrayVariable.gb';
import { buildJsArrayVariableGenerated } from './arrayVariable.gb';

export function buildDotNetArrayVariable(jsObject: any): any {
    return buildDotNetArrayVariableGenerated(jsObject);
}

export function buildJsArrayVariable(dotNetObject: any): any {
    return buildJsArrayVariableGenerated(dotNetObject);
}
