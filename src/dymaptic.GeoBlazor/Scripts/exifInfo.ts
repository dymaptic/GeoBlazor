import { buildJsExifInfoGenerated } from './exifInfo.gb';
import { buildDotNetExifInfoGenerated } from './exifInfo.gb';

export function buildDotNetExifInfo(jsObject: any): any {
    return buildDotNetExifInfoGenerated(jsObject);
}

export function buildJsExifInfo(dotNetObject: any): any {
    return buildJsExifInfoGenerated(dotNetObject);
}
