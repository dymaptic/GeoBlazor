import { buildDotNetAuthoringInfoGenerated } from './authoringInfo.gb';
import { buildJsAuthoringInfoGenerated } from './authoringInfo.gb';
export function buildJsAuthoringInfo(dotNetObject: any): any {
    return buildJsAuthoringInfoGenerated(dotNetObject);
}

export function buildDotNetAuthoringInfo(jsObject: any): any {
    return buildDotNetAuthoringInfoGenerated(jsObject);
}
