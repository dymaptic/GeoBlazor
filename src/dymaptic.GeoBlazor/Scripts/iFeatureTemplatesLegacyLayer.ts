import { buildDotNetIFeatureTemplatesLegacyLayerGenerated } from './iFeatureTemplatesLegacyLayer.gb';

export function buildDotNetIFeatureTemplatesLegacyLayer(jsObject: any): any {
    return buildDotNetIFeatureTemplatesLegacyLayerGenerated(jsObject);
}

export async function buildJsIFeatureTemplatesLegacyLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureTemplatesLegacyLayerGenerated } = await import('./iFeatureTemplatesLegacyLayer.gb');
    return await buildJsIFeatureTemplatesLegacyLayerGenerated(dotNetObject, layerId, viewId);
}
