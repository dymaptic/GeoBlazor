import { buildDotNetLineSymbol3DLayerGenerated } from './lineSymbol3DLayer.gb';
export function buildDotNetLineSymbol3DLayer(jsObject: any): any {
    return buildDotNetLineSymbol3DLayerGenerated(jsObject);
}

export async function buildJsLineSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsLineSymbol3DLayerGenerated } = await import('./lineSymbol3DLayer.gb');
    return await buildJsLineSymbol3DLayerGenerated(dotNetObject);
}
