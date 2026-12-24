import { buildDotNetILineSymbol3DSupportedSymbolLayerTypesGenerated } from './iLineSymbol3DSupportedSymbolLayerTypes.gb';

export function buildDotNetILineSymbol3DSupportedSymbolLayerTypes(jsObject: any): any {
    return buildDotNetILineSymbol3DSupportedSymbolLayerTypesGenerated(jsObject);
}

export async function buildJsILineSymbol3DSupportedSymbolLayerTypes(dotNetObject: any): Promise<any> {
    const { buildJsILineSymbol3DSupportedSymbolLayerTypesGenerated } =
        await import('./iLineSymbol3DSupportedSymbolLayerTypes.gb');
    return await buildJsILineSymbol3DSupportedSymbolLayerTypesGenerated(dotNetObject);
}
