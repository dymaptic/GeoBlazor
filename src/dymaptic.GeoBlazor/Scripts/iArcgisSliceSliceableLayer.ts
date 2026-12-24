
export async function buildDotNetIArcgisSliceSliceableLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcgisSliceSliceableLayerGenerated } = await import('./iArcgisSliceSliceableLayer.gb');
    return await buildDotNetIArcgisSliceSliceableLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcgisSliceSliceableLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcgisSliceSliceableLayerGenerated } = await import('./iArcgisSliceSliceableLayer.gb');
    return await buildJsIArcgisSliceSliceableLayerGenerated(dotNetObject, layerId, viewId);
}
