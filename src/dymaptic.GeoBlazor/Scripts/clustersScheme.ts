import { buildJsClustersSchemeGenerated } from './clustersScheme.gb';
import { buildDotNetClustersSchemeGenerated } from './clustersScheme.gb';
export function buildDotNetClustersScheme(jsObject: any): any {
    return buildDotNetClustersSchemeGenerated(jsObject);
}

export function buildJsClustersScheme(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsClustersSchemeGenerated(dotNetObject, layerId, viewId);
}
