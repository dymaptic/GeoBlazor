import { buildDotNetSearchIndexGenerated } from './searchIndex.gb';
import { buildJsSearchIndexGenerated } from './searchIndex.gb';

export function buildDotNetSearchIndex(jsObject: any): any {
    return buildDotNetSearchIndexGenerated(jsObject);
}

export function buildJsSearchIndex(dotNetObject: any): any {
    return buildJsSearchIndexGenerated(dotNetObject);
}
