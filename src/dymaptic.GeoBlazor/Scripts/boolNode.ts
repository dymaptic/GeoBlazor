import { buildDotNetBoolNodeGenerated } from './boolNode.gb';
import { buildJsBoolNodeGenerated } from './boolNode.gb';

export function buildDotNetBoolNode(jsObject: any): any {
    return buildDotNetBoolNodeGenerated(jsObject);
}

export function buildJsBoolNode(dotNetObject: any): any {
    return buildJsBoolNodeGenerated(dotNetObject);
}
