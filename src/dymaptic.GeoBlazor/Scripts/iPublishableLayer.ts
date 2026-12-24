import { buildDotNetIPublishableLayerGenerated } from './iPublishableLayer.gb';

export function buildDotNetIPublishableLayer(jsObject: any): any {
    return buildDotNetIPublishableLayerGenerated(jsObject);
}

export async function buildJsIPublishableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPublishableLayerGenerated } = await import('./iPublishableLayer.gb');
    return await buildJsIPublishableLayerGenerated(dotNetObject, layerId, viewId);
}
