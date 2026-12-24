import { buildDotNetUniqueValuesParametersFeatureGenerated } from './uniqueValuesParametersFeature.gb';
import { buildJsUniqueValuesParametersFeatureGenerated } from './uniqueValuesParametersFeature.gb';

export function buildDotNetUniqueValuesParametersFeature(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetUniqueValuesParametersFeatureGenerated(jsObject, layerId, viewId);
}

export function buildJsUniqueValuesParametersFeature(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsUniqueValuesParametersFeatureGenerated(dotNetObject, layerId, viewId);
}
