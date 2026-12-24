
export async function buildDotNetGeoRSSGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGeoRSSGraphicOriginGenerated } = await import('./geoRSSGraphicOrigin.gb');
    return await buildDotNetGeoRSSGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsGeoRSSGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGeoRSSGraphicOriginGenerated } = await import('./geoRSSGraphicOrigin.gb');
    return await buildJsGeoRSSGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
