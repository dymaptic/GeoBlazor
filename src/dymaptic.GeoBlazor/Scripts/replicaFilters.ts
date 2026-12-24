import { buildJsReplicaFiltersGenerated } from './replicaFilters.gb';
import { buildDotNetReplicaFiltersGenerated } from './replicaFilters.gb';
export function buildDotNetReplicaFilters(jsObject: any): any {
    return buildDotNetReplicaFiltersGenerated(jsObject);
}

export function buildJsReplicaFilters(dotNetObject: any): any {
    return buildJsReplicaFiltersGenerated(dotNetObject);
}
