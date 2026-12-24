import { buildDotNetBinaryNodeGenerated } from './binaryNode.gb';
import { buildJsBinaryNodeGenerated } from './binaryNode.gb';

export function buildDotNetBinaryNode(jsObject: any): any {
    return buildDotNetBinaryNodeGenerated(jsObject);
}

export function buildJsBinaryNode(dotNetObject: any): any {
    return buildJsBinaryNodeGenerated(dotNetObject);
}
