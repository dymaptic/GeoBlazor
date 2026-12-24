import { buildDotNetIArcgisLayerListNextFlowLayerGenerated } from './iArcgisLayerListNextFlowLayer.gb';

export function buildDotNetIArcgisLayerListNextFlowLayer(jsObject: any): any {
    return buildDotNetIArcgisLayerListNextFlowLayerGenerated(jsObject);
}

export async function buildJsIArcgisLayerListNextFlowLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcgisLayerListNextFlowLayerGenerated } = await import('./iArcgisLayerListNextFlowLayer.gb');
    return await buildJsIArcgisLayerListNextFlowLayerGenerated(dotNetObject, layerId, viewId);
}
