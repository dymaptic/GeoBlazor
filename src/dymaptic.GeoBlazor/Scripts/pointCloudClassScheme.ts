import { buildJsPointCloudClassSchemeGenerated } from './pointCloudClassScheme.gb';
import { buildDotNetPointCloudClassSchemeGenerated } from './pointCloudClassScheme.gb';

export function buildDotNetPointCloudClassScheme(jsObject: any): any {
    return buildDotNetPointCloudClassSchemeGenerated(jsObject);
}

export function buildJsPointCloudClassScheme(dotNetObject: any): any {
    return buildJsPointCloudClassSchemeGenerated(dotNetObject);
}
