import { buildDotNetWCSOnlineResourcesGenerated } from './wCSOnlineResources.gb';
import { buildJsWCSOnlineResourcesGenerated } from './wCSOnlineResources.gb';

export function buildDotNetWCSOnlineResources(jsObject: any): any {
    return buildDotNetWCSOnlineResourcesGenerated(jsObject);
}

export function buildJsWCSOnlineResources(dotNetObject: any): any {
    return buildJsWCSOnlineResourcesGenerated(dotNetObject);
}
