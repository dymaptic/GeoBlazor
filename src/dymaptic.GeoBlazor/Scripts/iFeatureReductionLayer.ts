import { buildDotNetIFeatureReductionLayerGenerated } from './iFeatureReductionLayer.gb';

export function buildDotNetIFeatureReductionLayer(jsObject: any): any {
    return buildDotNetIFeatureReductionLayerGenerated(jsObject);
}

export async function buildJsIFeatureReductionLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureReductionLayerGenerated } = await import('./iFeatureReductionLayer.gb');
    return await buildJsIFeatureReductionLayerGenerated(dotNetObject, layerId, viewId);
}
