
export async function buildDotNetIPointSymbolUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIPointSymbolUnionGenerated } = await import('./iPointSymbolUnion.gb');
    return await buildDotNetIPointSymbolUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIPointSymbolUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPointSymbolUnionGenerated } = await import('./iPointSymbolUnion.gb');
    return await buildJsIPointSymbolUnionGenerated(dotNetObject, layerId, viewId);
}
