
export async function buildDotNetClosestFacilityParametersPolylineBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilityParametersPolylineBarrierGenerated } =
        await import('./closestFacilityParametersPolylineBarrier.gb');
    return await buildDotNetClosestFacilityParametersPolylineBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilityParametersPolylineBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilityParametersPolylineBarrierGenerated } =
        await import('./closestFacilityParametersPolylineBarrier.gb');
    return await buildJsClosestFacilityParametersPolylineBarrierGenerated(dotNetObject, layerId, viewId);
}
