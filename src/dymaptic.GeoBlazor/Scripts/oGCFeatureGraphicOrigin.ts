
export async function buildDotNetOGCFeatureGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOGCFeatureGraphicOriginGenerated } = await import('./oGCFeatureGraphicOrigin.gb');
    return await buildDotNetOGCFeatureGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsOGCFeatureGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOGCFeatureGraphicOriginGenerated } = await import('./oGCFeatureGraphicOrigin.gb');
    return await buildJsOGCFeatureGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
