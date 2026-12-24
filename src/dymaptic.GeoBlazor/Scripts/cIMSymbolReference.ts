
export async function buildDotNetCIMSymbolReference(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolReferenceGenerated } = await import('./cIMSymbolReference.gb');
    return await buildDotNetCIMSymbolReferenceGenerated(jsObject);
}

export async function buildJsCIMSymbolReference(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMSymbolReferenceGenerated } = await import('./cIMSymbolReference.gb');
    return await buildJsCIMSymbolReferenceGenerated(dotNetObject, layerId, viewId);
}
