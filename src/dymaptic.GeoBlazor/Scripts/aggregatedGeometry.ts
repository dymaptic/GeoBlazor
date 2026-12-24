import { buildDotNetAggregatedGeometryGenerated } from './aggregatedGeometry.gb';
import { buildJsAggregatedGeometryGenerated } from './aggregatedGeometry.gb';

export function buildDotNetAggregatedGeometry(jsObject: any): any {
    return buildDotNetAggregatedGeometryGenerated(jsObject);
}

export function buildJsAggregatedGeometry(dotNetObject: any): any {
    return buildJsAggregatedGeometryGenerated(dotNetObject);
}
