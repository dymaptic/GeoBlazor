
export async function buildDotNetClosestFacilityParametersPointBarrier(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilityParametersPointBarrierGenerated } =
        await import('./closestFacilityParametersPointBarrier.gb');
    return await buildDotNetClosestFacilityParametersPointBarrierGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilityParametersPointBarrier(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilityParametersPointBarrierGenerated } =
        await import('./closestFacilityParametersPointBarrier.gb');
    return await buildJsClosestFacilityParametersPointBarrierGenerated(dotNetObject, layerId, viewId);
}
