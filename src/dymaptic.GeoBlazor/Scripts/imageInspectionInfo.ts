import { buildDotNetImageInspectionInfoGenerated } from './imageInspectionInfo.gb';
import { buildJsImageInspectionInfoGenerated } from './imageInspectionInfo.gb';

export function buildDotNetImageInspectionInfo(jsObject: any): any {
    return buildDotNetImageInspectionInfoGenerated(jsObject);
}

export function buildJsImageInspectionInfo(dotNetObject: any): any {
    return buildJsImageInspectionInfoGenerated(dotNetObject);
}
