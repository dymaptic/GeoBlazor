import { buildDotNetUniqueValueCountInfoGenerated } from './uniqueValueCountInfo.gb';
import { buildJsUniqueValueCountInfoGenerated } from './uniqueValueCountInfo.gb';

export function buildDotNetUniqueValueCountInfo(jsObject: any): any {
    return buildDotNetUniqueValueCountInfoGenerated(jsObject);
}

export function buildJsUniqueValueCountInfo(dotNetObject: any): any {
    return buildJsUniqueValueCountInfoGenerated(dotNetObject);
}
