import { buildDotNetIconSymbol3DLayerGenerated } from './iconSymbol3DLayer.gb';
export function buildDotNetIconSymbol3DLayer(jsObject: any): any {
    return buildDotNetIconSymbol3DLayerGenerated(jsObject);
}

export async function buildJsIconSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsIconSymbol3DLayerGenerated } = await import('./iconSymbol3DLayer.gb');
    return await buildJsIconSymbol3DLayerGenerated(dotNetObject);
}
