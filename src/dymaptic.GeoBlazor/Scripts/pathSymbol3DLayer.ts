import { buildDotNetPathSymbol3DLayerGenerated } from './pathSymbol3DLayer.gb';
export function buildDotNetPathSymbol3DLayer(jsObject: any): any {
    return buildDotNetPathSymbol3DLayerGenerated(jsObject);
}

export async function buildJsPathSymbol3DLayer(dotNetObject: any): Promise<any> {
    const { buildJsPathSymbol3DLayerGenerated } = await import('./pathSymbol3DLayer.gb');
    return await buildJsPathSymbol3DLayerGenerated(dotNetObject);
}
