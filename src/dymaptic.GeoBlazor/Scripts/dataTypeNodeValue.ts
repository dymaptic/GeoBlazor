import { buildJsDataTypeNodeValueGenerated } from './dataTypeNodeValue.gb';
import { buildDotNetDataTypeNodeValueGenerated } from './dataTypeNodeValue.gb';

export function buildDotNetDataTypeNodeValue(jsObject: any): any {
    return buildDotNetDataTypeNodeValueGenerated(jsObject);
}

export function buildJsDataTypeNodeValue(dotNetObject: any): any {
    return buildJsDataTypeNodeValueGenerated(dotNetObject);
}
