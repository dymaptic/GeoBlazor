
export async function buildDotNetGeoJSONLayerProperties(jsObject: any): Promise<any> {
    const { buildDotNetGeoJSONLayerPropertiesGenerated } = await import('./geoJSONLayerProperties.gb');
    return await buildDotNetGeoJSONLayerPropertiesGenerated(jsObject);
}

export async function buildJsGeoJSONLayerProperties(dotNetObject: any): Promise<any> {
    const { buildJsGeoJSONLayerPropertiesGenerated } = await import('./geoJSONLayerProperties.gb');
    return await buildJsGeoJSONLayerPropertiesGenerated(dotNetObject);
}
