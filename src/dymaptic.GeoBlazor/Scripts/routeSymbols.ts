
export async function buildDotNetRouteSymbols(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteSymbolsGenerated } = await import('./routeSymbols.gb');
    return await buildDotNetRouteSymbolsGenerated(jsObject, layerId, viewId);
}

export async function buildJsRouteSymbols(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteSymbolsGenerated } = await import('./routeSymbols.gb');
    return await buildJsRouteSymbolsGenerated(dotNetObject, layerId, viewId);
}
