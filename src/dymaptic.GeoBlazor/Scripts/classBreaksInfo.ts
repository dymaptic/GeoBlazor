import { buildJsClassBreaksInfoGenerated } from './classBreaksInfo.gb';
import { buildDotNetClassBreaksInfoGenerated } from './classBreaksInfo.gb';
export function buildDotNetClassBreaksInfo(jsObject: any): any {
    return buildDotNetClassBreaksInfoGenerated(jsObject);
}

export function buildJsClassBreaksInfo(dotNetObject: any): any {
    return buildJsClassBreaksInfoGenerated(dotNetObject);
}
