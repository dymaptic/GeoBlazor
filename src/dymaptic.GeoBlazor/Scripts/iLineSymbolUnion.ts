
export async function buildDotNetILineSymbolUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILineSymbolUnionGenerated } = await import('./iLineSymbolUnion.gb');
    return await buildDotNetILineSymbolUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsILineSymbolUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILineSymbolUnionGenerated } = await import('./iLineSymbolUnion.gb');
    return await buildJsILineSymbolUnionGenerated(dotNetObject, layerId, viewId);
}
