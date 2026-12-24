import { buildDotNetLODGenerated } from './lOD.gb';
import { buildJsLODGenerated } from './lOD.gb';

export function buildJsLOD(dotNetObject: any): any {
    return buildJsLODGenerated(dotNetObject);
}     

export function buildDotNetLOD(jsObject: any): any {
    return buildDotNetLODGenerated(jsObject);
}
