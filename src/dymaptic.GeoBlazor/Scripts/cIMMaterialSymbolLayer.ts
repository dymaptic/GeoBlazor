export async function buildDotNetCIMMaterialSymbolLayer(jsObject: any): Promise<any> {
    const { buildDotNetCIMMaterialSymbolLayerGenerated } = await import('./cIMMaterialSymbolLayer.gb');
    return await buildDotNetCIMMaterialSymbolLayerGenerated(jsObject);
}

export async function buildJsCIMMaterialSymbolLayer(dotNetObject: any): Promise<any> {
    const { buildJsCIMMaterialSymbolLayerGenerated } = await import('./cIMMaterialSymbolLayer.gb');
    return await buildJsCIMMaterialSymbolLayerGenerated(dotNetObject);
}
