
export async function buildDotNetClosestFacilityParametersPolygonBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilityParametersPolygonBarrierGenerated } =
        await import('./closestFacilityParametersPolygonBarrier.gb');
    return await buildDotNetClosestFacilityParametersPolygonBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilityParametersPolygonBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilityParametersPolygonBarrierGenerated } =
        await import('./closestFacilityParametersPolygonBarrier.gb');
    return await buildJsClosestFacilityParametersPolygonBarrierGenerated(dotNetObject, layerId, viewId);
}
