import { buildJsHeightModelInfoGenerated } from './heightModelInfo.gb';
import { buildDotNetHeightModelInfoGenerated } from './heightModelInfo.gb';

export function buildJsHeightModelInfo(dotNetObject: any): any {
    return buildJsHeightModelInfoGenerated(dotNetObject);
}     

export function buildDotNetHeightModelInfo(jsObject: any): any {
    return buildDotNetHeightModelInfoGenerated(jsObject);
}
