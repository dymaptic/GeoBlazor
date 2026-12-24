import { buildDotNetIPointSymbol3DSupportedSymbolLayerTypesGenerated } from './iPointSymbol3DSupportedSymbolLayerTypes.gb';

export function buildDotNetIPointSymbol3DSupportedSymbolLayerTypes(jsObject: any): any {
    return buildDotNetIPointSymbol3DSupportedSymbolLayerTypesGenerated(jsObject);
}

export async function buildJsIPointSymbol3DSupportedSymbolLayerTypes(dotNetObject: any): Promise<any> {
    const { buildJsIPointSymbol3DSupportedSymbolLayerTypesGenerated } =
        await import('./iPointSymbol3DSupportedSymbolLayerTypes.gb');
    return await buildJsIPointSymbol3DSupportedSymbolLayerTypesGenerated(dotNetObject);
}
