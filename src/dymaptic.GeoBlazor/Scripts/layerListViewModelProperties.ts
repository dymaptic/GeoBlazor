import { buildDotNetLayerListViewModelPropertiesGenerated } from './layerListViewModelProperties.gb';

export function buildDotNetLayerListViewModelProperties(jsObject: any): any {
    return buildDotNetLayerListViewModelPropertiesGenerated(jsObject);
}

export async function buildJsLayerListViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListViewModelPropertiesGenerated } = await import('./layerListViewModelProperties.gb');
    return await buildJsLayerListViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
