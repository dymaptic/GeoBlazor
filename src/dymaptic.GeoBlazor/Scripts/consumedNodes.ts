import { buildJsConsumedNodesGenerated } from './consumedNodes.gb';
import { buildDotNetConsumedNodesGenerated } from './consumedNodes.gb';

export function buildDotNetConsumedNodes(jsObject: any): any {
    return buildDotNetConsumedNodesGenerated(jsObject);
}

export function buildJsConsumedNodes(dotNetObject: any): any {
    return buildJsConsumedNodesGenerated(dotNetObject);
}
