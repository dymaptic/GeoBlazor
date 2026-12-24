import { buildDotNetIBlendLayerGenerated } from './iBlendLayer.gb';

export function buildDotNetIBlendLayer(jsObject: any): any {
    return buildDotNetIBlendLayerGenerated(jsObject);
}

export async function buildJsIBlendLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIBlendLayerGenerated } = await import('./iBlendLayer.gb');
    return await buildJsIBlendLayerGenerated(dotNetObject, layerId, viewId);
}
