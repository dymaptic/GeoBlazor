import { buildDotNetDataTypeNodeGenerated } from './dataTypeNode.gb';
import { buildJsDataTypeNodeGenerated } from './dataTypeNode.gb';

export function buildDotNetDataTypeNode(jsObject: any): any {
    return buildDotNetDataTypeNodeGenerated(jsObject);
}

export function buildJsDataTypeNode(dotNetObject: any): any {
    return buildJsDataTypeNodeGenerated(dotNetObject);
}
