
export async function buildDotNetGetDisplaySymbolOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGetDisplaySymbolOptionsGenerated } = await import('./getDisplaySymbolOptions.gb');
    return await buildDotNetGetDisplaySymbolOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsGetDisplaySymbolOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGetDisplaySymbolOptionsGenerated } = await import('./getDisplaySymbolOptions.gb');
    return await buildJsGetDisplaySymbolOptionsGenerated(dotNetObject, layerId, viewId);
}
