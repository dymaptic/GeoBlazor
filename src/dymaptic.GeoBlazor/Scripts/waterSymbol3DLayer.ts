import { buildDotNetWaterSymbol3DLayerGenerated } from './waterSymbol3DLayer.gb';

export function buildDotNetWaterSymbol3DLayer(jsObject: any): any {
    return buildDotNetWaterSymbol3DLayerGenerated(jsObject);
}

export async function buildJsWaterSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsWaterSymbol3DLayerGenerated } = await import('./waterSymbol3DLayer.gb');
    return await buildJsWaterSymbol3DLayerGenerated(dotNetObject);
}
