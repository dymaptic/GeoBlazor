
export async function buildDotNetGeoJSONGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeoJSONGraphicOriginGenerated } = await import('./geoJSONGraphicOrigin.gb');
    return await buildDotNetGeoJSONGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeoJSONGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeoJSONGraphicOriginGenerated } = await import('./geoJSONGraphicOrigin.gb');
    return await buildJsGeoJSONGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
