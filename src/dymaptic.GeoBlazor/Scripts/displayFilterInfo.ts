import { buildJsDisplayFilterInfoGenerated } from './displayFilterInfo.gb';
import { buildDotNetDisplayFilterInfoGenerated } from './displayFilterInfo.gb';
export function buildJsDisplayFilterInfo(dotNetObject: any): any {
    return buildJsDisplayFilterInfoGenerated(dotNetObject);
}     

export function buildDotNetDisplayFilterInfo(jsObject: any): any {
    return buildDotNetDisplayFilterInfoGenerated(jsObject);
}
