import { buildDotNetPointCloudFilterGenerated } from './pointCloudFilter.gb';
import { buildJsPointCloudFilterGenerated } from './pointCloudFilter.gb';
export function buildDotNetPointCloudFilter(jsObject: any): any {
    return buildDotNetPointCloudFilterGenerated(jsObject);
}

export function buildJsPointCloudFilter(dotNetObject: any): any {
    return buildJsPointCloudFilterGenerated(dotNetObject);
}
