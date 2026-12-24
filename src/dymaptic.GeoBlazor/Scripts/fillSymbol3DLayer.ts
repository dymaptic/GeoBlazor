
export async function buildDotNetFillSymbol3DLayer(jsObject: any): Promise<any> {
    const { buildDotNetFillSymbol3DLayerGenerated } = await import('./fillSymbol3DLayer.gb');
    return await buildDotNetFillSymbol3DLayerGenerated(jsObject);
}

export async function buildJsFillSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsFillSymbol3DLayerGenerated } = await import('./fillSymbol3DLayer.gb');
    return await buildJsFillSymbol3DLayerGenerated(dotNetObject);
}
