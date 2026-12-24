
export async function buildDotNetFeatureGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureGraphicOriginGenerated } = await import('./featureGraphicOrigin.gb');
    return await buildDotNetFeatureGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureGraphicOriginGenerated } = await import('./featureGraphicOrigin.gb');
    return await buildJsFeatureGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
