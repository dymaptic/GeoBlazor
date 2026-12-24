
export async function buildDotNetServiceAreaParametersPolygonBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaParametersPolygonBarrierGenerated } =
        await import('./serviceAreaParametersPolygonBarrier.gb');
    return await buildDotNetServiceAreaParametersPolygonBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaParametersPolygonBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaParametersPolygonBarrierGenerated } =
        await import('./serviceAreaParametersPolygonBarrier.gb');
    return await buildJsServiceAreaParametersPolygonBarrierGenerated(dotNetObject, layerId, viewId);
}
