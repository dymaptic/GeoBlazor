import { buildDotNetListNodeGenerated } from './listNode.gb';
import { buildJsListNodeGenerated } from './listNode.gb';

export function buildDotNetListNode(jsObject: any): any {
    return buildDotNetListNodeGenerated(jsObject);
}

export function buildJsListNode(dotNetObject: any): any {
    return buildJsListNodeGenerated(dotNetObject);
}
