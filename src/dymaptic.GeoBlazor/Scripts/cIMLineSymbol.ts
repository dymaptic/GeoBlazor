
export async function buildDotNetCIMLineSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMLineSymbolGenerated } = await import('./cIMLineSymbol.gb');
    return await buildDotNetCIMLineSymbolGenerated(jsObject);
}

export async function buildJsCIMLineSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMLineSymbolGenerated } = await import('./cIMLineSymbol.gb');
    return await buildJsCIMLineSymbolGenerated(dotNetObject, layerId, viewId);
}
