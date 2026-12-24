
export async function buildDotNetISketchPolylineSymbol(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISketchPolylineSymbolGenerated } = await import('./iSketchPolylineSymbol.gb');
    return await buildDotNetISketchPolylineSymbolGenerated(jsObject, layerId, viewId);
}

export async function buildJsISketchPolylineSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISketchPolylineSymbolGenerated } = await import('./iSketchPolylineSymbol.gb');
    return await buildJsISketchPolylineSymbolGenerated(dotNetObject, layerId, viewId);
}
