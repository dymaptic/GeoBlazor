export async function buildDotNetGenerateSymbolResponse(jsObject: any): Promise<any> {
    const { buildDotNetGenerateSymbolResponseGenerated } = await import('./generateSymbolResponse.gb');
    return await buildDotNetGenerateSymbolResponseGenerated(jsObject);
}

export async function buildJsGenerateSymbolResponse(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGenerateSymbolResponseGenerated } = await import('./generateSymbolResponse.gb');
    return await buildJsGenerateSymbolResponseGenerated(dotNetObject, layerId, viewId);
}
