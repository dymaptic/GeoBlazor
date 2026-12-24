
export async function buildDotNetIPolygonSymbolUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIPolygonSymbolUnionGenerated } = await import('./iPolygonSymbolUnion.gb');
    return await buildDotNetIPolygonSymbolUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIPolygonSymbolUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPolygonSymbolUnionGenerated } = await import('./iPolygonSymbolUnion.gb');
    return await buildJsIPolygonSymbolUnionGenerated(dotNetObject, layerId, viewId);
}
