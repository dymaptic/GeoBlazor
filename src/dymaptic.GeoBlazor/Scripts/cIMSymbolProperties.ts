
export async function buildDotNetCIMSymbolProperties(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolPropertiesGenerated } = await import('./cIMSymbolProperties.gb');
    return await buildDotNetCIMSymbolPropertiesGenerated(jsObject);
}

export async function buildJsCIMSymbolProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMSymbolPropertiesGenerated } = await import('./cIMSymbolProperties.gb');
    return await buildJsCIMSymbolPropertiesGenerated(dotNetObject, layerId, viewId);
}
