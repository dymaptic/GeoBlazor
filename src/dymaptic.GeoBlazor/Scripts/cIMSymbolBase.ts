
export async function buildDotNetCIMSymbolBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolBaseGenerated } = await import('./cIMSymbolBase.gb');
    return await buildDotNetCIMSymbolBaseGenerated(jsObject);
}

export async function buildJsCIMSymbolBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMSymbolBaseGenerated } = await import('./cIMSymbolBase.gb');
    return await buildJsCIMSymbolBaseGenerated(dotNetObject, layerId, viewId);
}
