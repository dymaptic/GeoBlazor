import { buildDotNetExifTagGenerated } from './exifTag.gb';
import { buildJsExifTagGenerated } from './exifTag.gb';

export function buildDotNetExifTag(jsObject: any): any {
    return buildDotNetExifTagGenerated(jsObject);
}

export function buildJsExifTag(dotNetObject: any): any {
    return buildJsExifTagGenerated(dotNetObject);
}
