export async function buildDotNetSymbol3DLayer(jsObject: any): Promise<any> {
    const { buildDotNetSymbol3DLayerGenerated } = await import('./symbol3DLayer.gb');
    return await buildDotNetSymbol3DLayerGenerated(jsObject);
}

export async function buildJsSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsSymbol3DLayerGenerated } = await import('./symbol3DLayer.gb');
    return await buildJsSymbol3DLayerGenerated(dotNetObject);
}
