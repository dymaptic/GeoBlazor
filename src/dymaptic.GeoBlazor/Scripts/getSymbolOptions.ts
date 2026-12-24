
export async function buildDotNetGetSymbolOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGetSymbolOptionsGenerated } = await import('./getSymbolOptions.gb');
    return await buildDotNetGetSymbolOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsGetSymbolOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGetSymbolOptionsGenerated } = await import('./getSymbolOptions.gb');
    return await buildJsGetSymbolOptionsGenerated(dotNetObject, layerId, viewId);
}
