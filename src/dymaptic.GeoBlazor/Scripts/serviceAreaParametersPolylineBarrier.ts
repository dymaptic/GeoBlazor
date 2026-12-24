
export async function buildDotNetServiceAreaParametersPolylineBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaParametersPolylineBarrierGenerated } =
        await import('./serviceAreaParametersPolylineBarrier.gb');
    return await buildDotNetServiceAreaParametersPolylineBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaParametersPolylineBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaParametersPolylineBarrierGenerated } =
        await import('./serviceAreaParametersPolylineBarrier.gb');
    return await buildJsServiceAreaParametersPolylineBarrierGenerated(dotNetObject, layerId, viewId);
}
