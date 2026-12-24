import { buildDotNetTimeSeriesFieldTimeMappingGenerated } from './timeSeriesFieldTimeMapping.gb';
import { buildJsTimeSeriesFieldTimeMappingGenerated } from './timeSeriesFieldTimeMapping.gb';

export function buildDotNetTimeSeriesFieldTimeMapping(jsObject: any): any {
    return buildDotNetTimeSeriesFieldTimeMappingGenerated(jsObject);
}

export function buildJsTimeSeriesFieldTimeMapping(dotNetObject: any): any {
    return buildJsTimeSeriesFieldTimeMappingGenerated(dotNetObject);
}
