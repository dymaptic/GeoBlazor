
import { hasValue } from './geoBlazor';
import { buildJsFeatureSet } from './featureSet';

export async function buildDotNetRouteParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersGenerated } = await import('./routeParameters.gb');
    return await buildDotNetRouteParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersGenerated } = await import('./routeParameters.gb');
    const jsRouteParameters = await buildJsRouteParametersGenerated(dotNetObject, layerId, viewId);
    // GeoBlazor renames the ArcGIS `stops` union member to `featureSetStops` (a FeatureSet) on the
    // C# side, so the generated builder (which only knows the ArcGIS name) never maps it. Restore the
    // mapping here: without stops, ArcGIS route.solve() rejects the parameters and the interop throws.
    if (hasValue(dotNetObject.featureSetStops)) {
        jsRouteParameters.stops = buildJsFeatureSet(dotNetObject.featureSetStops);
    }
    return jsRouteParameters;
}
