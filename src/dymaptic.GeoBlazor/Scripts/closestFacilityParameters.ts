
export async function buildDotNetClosestFacilityParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilityParametersGenerated } = await import('./closestFacilityParameters.gb');
    return await buildDotNetClosestFacilityParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilityParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilityParametersGenerated } = await import('./closestFacilityParameters.gb');
    return await buildJsClosestFacilityParametersGenerated(dotNetObject, layerId, viewId);
}
