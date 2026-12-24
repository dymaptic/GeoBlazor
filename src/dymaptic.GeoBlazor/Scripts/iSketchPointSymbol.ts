
export async function buildDotNetISketchPointSymbol(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISketchPointSymbolGenerated } = await import('./iSketchPointSymbol.gb');
    return await buildDotNetISketchPointSymbolGenerated(jsObject, layerId, viewId);
}

export async function buildJsISketchPointSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISketchPointSymbolGenerated } = await import('./iSketchPointSymbol.gb');
    return await buildJsISketchPointSymbolGenerated(dotNetObject, layerId, viewId);
}
