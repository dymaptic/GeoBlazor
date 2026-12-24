import { buildDotNetWMSLayerPropertiesGenerated } from './wMSLayerProperties.gb';

export function buildDotNetWMSLayerProperties(jsObject: any): any {
    return buildDotNetWMSLayerPropertiesGenerated(jsObject);
}

export async function buildJsWMSLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWMSLayerPropertiesGenerated } = await import('./wMSLayerProperties.gb');
    return await buildJsWMSLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
