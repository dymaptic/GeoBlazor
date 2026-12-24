import { buildDotNetIGroupLayerGenerated } from './iGroupLayer.gb';
export function buildDotNetIGroupLayer(jsObject: any): any {
    return buildDotNetIGroupLayerGenerated(jsObject);
}

export async function buildJsIGroupLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIGroupLayerGenerated } = await import('./iGroupLayer.gb');
    return await buildJsIGroupLayerGenerated(dotNetObject, layerId, viewId);
}
