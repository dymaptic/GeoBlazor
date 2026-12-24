
export async function buildDotNetCIMPolygonSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMPolygonSymbolGenerated } = await import('./cIMPolygonSymbol.gb');
    return await buildDotNetCIMPolygonSymbolGenerated(jsObject);
}

export async function buildJsCIMPolygonSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMPolygonSymbolGenerated } = await import('./cIMPolygonSymbol.gb');
    return await buildJsCIMPolygonSymbolGenerated(dotNetObject, layerId, viewId);
}
