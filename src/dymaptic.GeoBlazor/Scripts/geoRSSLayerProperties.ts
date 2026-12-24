
export async function buildDotNetGeoRSSLayerProperties(jsObject: any, viewId: string | null): Promise<any> {
    const { buildDotNetGeoRSSLayerPropertiesGenerated } = await import('./geoRSSLayerProperties.gb');
    return await buildDotNetGeoRSSLayerPropertiesGenerated(jsObject, viewId);
}

export async function buildJsGeoRSSLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeoRSSLayerPropertiesGenerated } = await import('./geoRSSLayerProperties.gb');
    return await buildJsGeoRSSLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
