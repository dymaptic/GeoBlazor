export async function buildDotNetExtrudeSymbol3DLayer(jsObject: any): Promise<any> {
    const { buildDotNetExtrudeSymbol3DLayerGenerated } = await import('./extrudeSymbol3DLayer.gb');
    return await buildDotNetExtrudeSymbol3DLayerGenerated(jsObject);
}

export async function buildJsExtrudeSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsExtrudeSymbol3DLayerGenerated } = await import('./extrudeSymbol3DLayer.gb');
    return await buildJsExtrudeSymbol3DLayerGenerated(dotNetObject);
}
