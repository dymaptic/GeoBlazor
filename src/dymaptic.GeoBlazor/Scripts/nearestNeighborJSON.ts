import { buildDotNetNearestNeighborJSONGenerated } from './nearestNeighborJSON.gb';
import { buildJsNearestNeighborJSONGenerated } from './nearestNeighborJSON.gb';

export function buildDotNetNearestNeighborJSON(jsObject: any): any {
    return buildDotNetNearestNeighborJSONGenerated(jsObject);
}

export function buildJsNearestNeighborJSON(dotNetObject: any): any {
    return buildJsNearestNeighborJSONGenerated(dotNetObject);
}
