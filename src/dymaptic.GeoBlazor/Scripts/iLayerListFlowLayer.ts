import { buildDotNetILayerListFlowLayerGenerated } from './iLayerListFlowLayer.gb';

export function buildDotNetILayerListFlowLayer(jsObject: any): any {
    return buildDotNetILayerListFlowLayerGenerated(jsObject);
}

export async function buildJsILayerListFlowLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayerListFlowLayerGenerated } = await import('./iLayerListFlowLayer.gb');
    return await buildJsILayerListFlowLayerGenerated(dotNetObject, layerId, viewId);
}
