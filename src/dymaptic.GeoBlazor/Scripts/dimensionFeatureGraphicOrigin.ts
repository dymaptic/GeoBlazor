
export async function buildDotNetDimensionFeatureGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDimensionFeatureGraphicOriginGenerated } = await import('./dimensionFeatureGraphicOrigin.gb');
    return await buildDotNetDimensionFeatureGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsDimensionFeatureGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDimensionFeatureGraphicOriginGenerated } = await import('./dimensionFeatureGraphicOrigin.gb');
    return await buildJsDimensionFeatureGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
