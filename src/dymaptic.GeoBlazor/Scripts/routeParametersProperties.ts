
export async function buildDotNetRouteParametersProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteParametersPropertiesGenerated } = await import('./routeParametersProperties.gb');
    return await buildDotNetRouteParametersPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteParametersProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteParametersPropertiesGenerated } = await import('./routeParametersProperties.gb');
    return await buildJsRouteParametersPropertiesGenerated(dotNetObject, layerId, viewId);
}
