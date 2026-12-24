import { buildDotNetObjectSymbol3DLayerGenerated } from './objectSymbol3DLayer.gb';
export function buildDotNetObjectSymbol3DLayer(jsObject: any): any {
    return buildDotNetObjectSymbol3DLayerGenerated(jsObject);
}

export async function buildJsObjectSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsObjectSymbol3DLayerGenerated } = await import('./objectSymbol3DLayer.gb');
    return await buildJsObjectSymbol3DLayerGenerated(dotNetObject);
}
