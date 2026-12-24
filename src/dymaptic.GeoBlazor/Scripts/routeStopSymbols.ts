
export async function buildDotNetRouteStopSymbols(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteStopSymbolsGenerated } = await import('./routeStopSymbols.gb');
    return await buildDotNetRouteStopSymbolsGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteStopSymbols(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteStopSymbolsGenerated } = await import('./routeStopSymbols.gb');
    return await buildJsRouteStopSymbolsGenerated(dotNetObject, layerId, viewId);
}
