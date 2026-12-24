
export async function buildDotNetICIMSymbolUnion(jsObject: any): Promise<any> {
    const { buildDotNetICIMSymbolUnionGenerated } = await import('./iCIMSymbolUnion.gb');
    return await buildDotNetICIMSymbolUnionGenerated(jsObject);
}

export async function buildJsICIMSymbolUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsICIMSymbolUnionGenerated } = await import('./iCIMSymbolUnion.gb');
    return await buildJsICIMSymbolUnionGenerated(dotNetObject, layerId, viewId);
}
