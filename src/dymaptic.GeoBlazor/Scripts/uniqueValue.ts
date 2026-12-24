import { buildDotNetUniqueValueGenerated } from './uniqueValue.gb';
import { buildJsUniqueValueGenerated } from './uniqueValue.gb';

export function buildJsUniqueValue(dotNetObject: any): any {
    return buildJsUniqueValueGenerated(dotNetObject);
}
export function buildDotNetUniqueValue(jsObject: any): any {
    return buildDotNetUniqueValueGenerated(jsObject);
}
