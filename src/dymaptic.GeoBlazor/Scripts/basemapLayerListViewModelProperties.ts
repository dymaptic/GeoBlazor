import { buildDotNetBasemapLayerListViewModelPropertiesGenerated } from './basemapLayerListViewModelProperties.gb';

export function buildDotNetBasemapLayerListViewModelProperties(jsObject: any): any {
    return buildDotNetBasemapLayerListViewModelPropertiesGenerated(jsObject);
}

export async function buildJsBasemapLayerListViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapLayerListViewModelPropertiesGenerated } =
        await import('./basemapLayerListViewModelProperties.gb');
    return await buildJsBasemapLayerListViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
