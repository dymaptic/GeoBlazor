
export async function buildDotNetISketchPolygonSymbol(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISketchPolygonSymbolGenerated } = await import('./iSketchPolygonSymbol.gb');
    return await buildDotNetISketchPolygonSymbolGenerated(jsObject, layerId, viewId);
}

export async function buildJsISketchPolygonSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISketchPolygonSymbolGenerated } = await import('./iSketchPolygonSymbol.gb');
    return await buildJsISketchPolygonSymbolGenerated(dotNetObject, layerId, viewId);
}
