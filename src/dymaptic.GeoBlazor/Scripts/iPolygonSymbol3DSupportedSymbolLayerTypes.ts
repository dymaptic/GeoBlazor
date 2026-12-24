export async function buildDotNetIPolygonSymbol3DSupportedSymbolLayerTypes(jsObject: any): Promise<any> {
    const { buildDotNetIPolygonSymbol3DSupportedSymbolLayerTypesGenerated } =
        await import('./iPolygonSymbol3DSupportedSymbolLayerTypes.gb');
    return await buildDotNetIPolygonSymbol3DSupportedSymbolLayerTypesGenerated(jsObject);
}

export async function buildJsIPolygonSymbol3DSupportedSymbolLayerTypes(dotNetObject: any): Promise<any> {
    const { buildJsIPolygonSymbol3DSupportedSymbolLayerTypesGenerated } =
        await import('./iPolygonSymbol3DSupportedSymbolLayerTypes.gb');
    return await buildJsIPolygonSymbol3DSupportedSymbolLayerTypesGenerated(dotNetObject);
}
