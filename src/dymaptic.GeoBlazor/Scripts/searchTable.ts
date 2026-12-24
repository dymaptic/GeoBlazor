import { buildDotNetSearchTableGenerated } from './searchTable.gb';
import { buildJsSearchTableGenerated } from './searchTable.gb';

export function buildJsSearchTable(dotNetObject: any): any {
    return buildJsSearchTableGenerated(dotNetObject);
}     

export function buildDotNetSearchTable(jsObject: any): any {
    return buildDotNetSearchTableGenerated(jsObject);
}
