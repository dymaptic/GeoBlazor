import { buildDotNetIScaleRangeLayerGenerated } from './iScaleRangeLayer.gb';

export function buildDotNetIScaleRangeLayer(jsObject: any): any {
    return buildDotNetIScaleRangeLayerGenerated(jsObject);
}

export async function buildJsIScaleRangeLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIScaleRangeLayerGenerated } = await import('./iScaleRangeLayer.gb');
    return await buildJsIScaleRangeLayerGenerated(dotNetObject, layerId, viewId);
}
