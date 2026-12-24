import { buildJsUpdateParamsFieldInfoGenerated } from './updateParamsFieldInfo.gb';
import { buildDotNetUpdateParamsFieldInfoGenerated } from './updateParamsFieldInfo.gb';
export function buildDotNetUpdateParamsFieldInfo(jsObject: any): any {
    return buildDotNetUpdateParamsFieldInfoGenerated(jsObject);
}

export function buildJsUpdateParamsFieldInfo(dotNetObject: any): any {
    return buildJsUpdateParamsFieldInfoGenerated(dotNetObject);
}
