import { buildDotNetViewshedLayerViewPropertiesGenerated } from './viewshedLayerViewProperties.gb';

export function buildDotNetViewshedLayerViewProperties(jsObject: any): any {
    return buildDotNetViewshedLayerViewPropertiesGenerated(jsObject);
}

export async function buildJsViewshedLayerViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewshedLayerViewPropertiesGenerated } = await import('./viewshedLayerViewProperties.gb');
    return await buildJsViewshedLayerViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
