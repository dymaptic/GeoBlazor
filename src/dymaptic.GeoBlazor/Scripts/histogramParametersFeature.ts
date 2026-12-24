import { buildDotNetHistogramParametersFeatureGenerated } from './histogramParametersFeature.gb';
import { buildJsHistogramParametersFeatureGenerated } from './histogramParametersFeature.gb';

export function buildDotNetHistogramParametersFeature(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetHistogramParametersFeatureGenerated(jsObject, layerId, viewId);
}

export function buildJsHistogramParametersFeature(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsHistogramParametersFeatureGenerated(dotNetObject, layerId, viewId);
}
