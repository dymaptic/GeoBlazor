
export async function buildDotNetCIMSymbolLayerBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolLayerBaseGenerated } = await import('./cIMSymbolLayerBase.gb');
    return await buildDotNetCIMSymbolLayerBaseGenerated(jsObject);
}

export async function buildJsCIMSymbolLayerBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMSymbolLayerBaseGenerated } = await import('./cIMSymbolLayerBase.gb');
    return await buildJsCIMSymbolLayerBaseGenerated(dotNetObject, layerId, viewId);
}
