
export async function buildDotNetCIMPointSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMPointSymbolGenerated } = await import('./cIMPointSymbol.gb');
    return await buildDotNetCIMPointSymbolGenerated(jsObject);
}

export async function buildJsCIMPointSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMPointSymbolGenerated } = await import('./cIMPointSymbol.gb');
    return await buildJsCIMPointSymbolGenerated(dotNetObject, layerId, viewId);
}
