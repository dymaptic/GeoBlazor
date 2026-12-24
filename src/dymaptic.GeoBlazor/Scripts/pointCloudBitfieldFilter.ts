import { buildDotNetPointCloudBitfieldFilterGenerated } from './pointCloudBitfieldFilter.gb';
import { buildJsPointCloudBitfieldFilterGenerated } from './pointCloudBitfieldFilter.gb';

export function buildDotNetPointCloudBitfieldFilter(jsObject: any): any {
    return buildDotNetPointCloudBitfieldFilterGenerated(jsObject);
}

export function buildJsPointCloudBitfieldFilter(dotNetObject: any): any {
    return buildJsPointCloudBitfieldFilterGenerated(dotNetObject);
}
