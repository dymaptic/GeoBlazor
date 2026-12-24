import { buildDotNetSearchTableFieldGenerated } from './searchTableField.gb';
import { buildJsSearchTableFieldGenerated } from './searchTableField.gb';

export function buildJsSearchTableField(dotNetObject: any): any {
    return buildJsSearchTableFieldGenerated(dotNetObject);
}     

export function buildDotNetSearchTableField(jsObject: any): any {
    return buildDotNetSearchTableFieldGenerated(jsObject);
}
