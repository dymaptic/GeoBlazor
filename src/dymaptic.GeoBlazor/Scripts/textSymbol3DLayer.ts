import { buildDotNetTextSymbol3DLayerGenerated } from './textSymbol3DLayer.gb';

export function buildDotNetTextSymbol3DLayer(jsObject: any): any {
    return buildDotNetTextSymbol3DLayerGenerated(jsObject);
}

export async function buildJsTextSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsTextSymbol3DLayerGenerated } = await import('./textSymbol3DLayer.gb');
    return await buildJsTextSymbol3DLayerGenerated(dotNetObject);
}
