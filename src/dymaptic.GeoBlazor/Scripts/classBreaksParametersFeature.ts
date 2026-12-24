import { buildDotNetClassBreaksParametersFeatureGenerated } from './classBreaksParametersFeature.gb';
import { buildJsClassBreaksParametersFeatureGenerated } from './classBreaksParametersFeature.gb';

export function buildDotNetClassBreaksParametersFeature(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetClassBreaksParametersFeatureGenerated(jsObject, layerId, viewId);
}

export function buildJsClassBreaksParametersFeature(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsClassBreaksParametersFeatureGenerated(dotNetObject, layerId, viewId);
}
