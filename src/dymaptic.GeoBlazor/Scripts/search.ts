import { buildDotNetSearchGenerated } from './search.gb';
import { buildJsSearchGenerated } from './search.gb';

export function buildJsSearch(dotNetObject: any): any {
    return buildJsSearchGenerated(dotNetObject);
}

export function buildDotNetSearch(jsObject: any): any {
    return buildDotNetSearchGenerated(jsObject);
}
