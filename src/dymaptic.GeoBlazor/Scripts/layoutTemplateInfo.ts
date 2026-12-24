import { buildDotNetLayoutTemplateInfoGenerated } from './layoutTemplateInfo.gb';
import { buildJsLayoutTemplateInfoGenerated } from './layoutTemplateInfo.gb';
export function buildDotNetLayoutTemplateInfo(jsObject: any): any {
    return buildDotNetLayoutTemplateInfoGenerated(jsObject);
}

export function buildJsLayoutTemplateInfo(dotNetObject: any): any {
    return buildJsLayoutTemplateInfoGenerated(dotNetObject);
}
