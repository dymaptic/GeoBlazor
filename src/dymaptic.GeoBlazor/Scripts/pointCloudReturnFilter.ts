import { buildDotNetPointCloudReturnFilterGenerated } from './pointCloudReturnFilter.gb';
import { buildJsPointCloudReturnFilterGenerated } from './pointCloudReturnFilter.gb';

export function buildDotNetPointCloudReturnFilter(jsObject: any): any {
    return buildDotNetPointCloudReturnFilterGenerated(jsObject);
}

export function buildJsPointCloudReturnFilter(dotNetObject: any): any {
    return buildJsPointCloudReturnFilterGenerated(dotNetObject);
}
