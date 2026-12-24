import { buildDotNetColorUniqueValueInfoGenerated } from './colorUniqueValueInfo.gb';
import { buildJsColorUniqueValueInfoGenerated } from './colorUniqueValueInfo.gb';

export function buildDotNetColorUniqueValueInfo(jsObject: any): any {
    return buildDotNetColorUniqueValueInfoGenerated(jsObject);
}

export function buildJsColorUniqueValueInfo(dotNetObject: any): any {
    return buildJsColorUniqueValueInfoGenerated(dotNetObject);
}
