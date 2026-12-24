
export async function buildDotNetCIMTextSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMTextSymbolGenerated } = await import('./cIMTextSymbol.gb');
    return await buildDotNetCIMTextSymbolGenerated(jsObject);
}

export async function buildJsCIMTextSymbol(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMTextSymbolGenerated } = await import('./cIMTextSymbol.gb');
    return await buildJsCIMTextSymbolGenerated(dotNetObject, layerId, viewId);
}
