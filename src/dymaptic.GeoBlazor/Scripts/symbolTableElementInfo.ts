import { buildJsSymbolTableElementInfoGenerated } from './symbolTableElementInfo.gb';
import { buildDotNetSymbolTableElementInfoGenerated } from './symbolTableElementInfo.gb';
export function buildJsSymbolTableElementInfo(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsSymbolTableElementInfoGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetSymbolTableElementInfo(jsObject: any): any {
    return buildDotNetSymbolTableElementInfoGenerated(jsObject);
}
