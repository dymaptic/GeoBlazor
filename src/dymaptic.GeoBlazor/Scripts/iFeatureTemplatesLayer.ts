import { buildDotNetIFeatureTemplatesLayerGenerated } from './iFeatureTemplatesLayer.gb';

export function buildDotNetIFeatureTemplatesLayer(jsObject: any): any {
    return buildDotNetIFeatureTemplatesLayerGenerated(jsObject);
}

export async function buildJsIFeatureTemplatesLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureTemplatesLayerGenerated } = await import('./iFeatureTemplatesLayer.gb');
    return await buildJsIFeatureTemplatesLayerGenerated(dotNetObject, layerId, viewId);
}
