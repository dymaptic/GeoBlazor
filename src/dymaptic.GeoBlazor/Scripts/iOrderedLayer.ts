import { buildDotNetIOrderedLayerGenerated } from './iOrderedLayer.gb';

export function buildDotNetIOrderedLayer(jsObject: any): any {
    return buildDotNetIOrderedLayerGenerated(jsObject);
}

export async function buildJsIOrderedLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIOrderedLayerGenerated } = await import('./iOrderedLayer.gb');
    return await buildJsIOrderedLayerGenerated(dotNetObject, layerId, viewId);
}
