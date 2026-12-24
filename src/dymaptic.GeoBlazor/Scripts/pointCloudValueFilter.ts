import { buildDotNetPointCloudValueFilterGenerated } from './pointCloudValueFilter.gb';
import { buildJsPointCloudValueFilterGenerated } from './pointCloudValueFilter.gb';

export function buildDotNetPointCloudValueFilter(jsObject: any): any {
    return buildDotNetPointCloudValueFilterGenerated(jsObject);
}

export function buildJsPointCloudValueFilter(dotNetObject: any): any {
    return buildJsPointCloudValueFilterGenerated(dotNetObject);
}
