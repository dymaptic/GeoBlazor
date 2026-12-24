import { buildDotNetCurrentUserNodeGenerated } from './currentUserNode.gb';
import { buildJsCurrentUserNodeGenerated } from './currentUserNode.gb';

export function buildDotNetCurrentUserNode(jsObject: any): any {
    return buildDotNetCurrentUserNodeGenerated(jsObject);
}

export function buildJsCurrentUserNode(dotNetObject: any): any {
    return buildJsCurrentUserNodeGenerated(dotNetObject);
}
