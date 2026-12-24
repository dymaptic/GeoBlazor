import { buildJsImageSymbolTableElementInfoGenerated } from './imageSymbolTableElementInfo.gb';
import { buildDotNetImageSymbolTableElementInfoGenerated } from './imageSymbolTableElementInfo.gb';
export function buildJsImageSymbolTableElementInfo(dotNetObject: any): any {
    return buildJsImageSymbolTableElementInfoGenerated(dotNetObject);
}     

export function buildDotNetImageSymbolTableElementInfo(jsObject: any): any {
    return buildDotNetImageSymbolTableElementInfoGenerated(jsObject);
}
