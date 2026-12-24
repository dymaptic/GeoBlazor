
export async function buildDotNetIArcGISCachedService(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcGISCachedServiceGenerated } = await import('./iArcGISCachedService.gb');
    return await buildDotNetIArcGISCachedServiceGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcGISCachedService(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcGISCachedServiceGenerated } = await import('./iArcGISCachedService.gb');
    return await buildJsIArcGISCachedServiceGenerated(dotNetObject, layerId, viewId);
}
