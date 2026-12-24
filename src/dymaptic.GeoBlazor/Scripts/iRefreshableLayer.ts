import { buildDotNetIRefreshableLayerGenerated } from './iRefreshableLayer.gb';

export function buildDotNetIRefreshableLayer(jsObject: any): any {
    return buildDotNetIRefreshableLayerGenerated(jsObject);
}

export async function buildJsIRefreshableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIRefreshableLayerGenerated } = await import('./iRefreshableLayer.gb');
    return await buildJsIRefreshableLayerGenerated(dotNetObject, layerId, viewId);
}
