import { buildDotNetBasemapPropertiesGenerated } from './basemapProperties.gb';

export function buildDotNetBasemapProperties(jsObject: any): any {
    return buildDotNetBasemapPropertiesGenerated(jsObject);
}

export async function buildJsBasemapProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBasemapPropertiesGenerated } = await import('./basemapProperties.gb');
    return await buildJsBasemapPropertiesGenerated(dotNetObject, layerId, viewId);
}
