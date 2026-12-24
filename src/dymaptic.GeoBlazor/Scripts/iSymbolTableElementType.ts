
export async function buildDotNetISymbolTableElementType(jsObject: any): Promise<any> {
    const { buildDotNetISymbolTableElementTypeGenerated } = await import('./iSymbolTableElementType.gb');
    return await buildDotNetISymbolTableElementTypeGenerated(jsObject);
}

export async function buildJsISymbolTableElementType(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISymbolTableElementTypeGenerated } = await import('./iSymbolTableElementType.gb');
    return await buildJsISymbolTableElementTypeGenerated(dotNetObject, layerId, viewId);
}
