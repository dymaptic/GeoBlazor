import { buildJsDisplayFieldGenerated } from './displayField.gb';
import { buildDotNetDisplayFieldGenerated } from './displayField.gb';

export function buildDotNetDisplayField(jsObject: any): any {
    return buildDotNetDisplayFieldGenerated(jsObject);
}

export function buildJsDisplayField(dotNetObject: any): any {
    return buildJsDisplayFieldGenerated(dotNetObject);
}
