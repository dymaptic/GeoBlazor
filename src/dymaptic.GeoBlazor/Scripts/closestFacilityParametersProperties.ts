
export async function buildDotNetClosestFacilityParametersProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilityParametersPropertiesGenerated } =
        await import('./closestFacilityParametersProperties.gb');
    return await buildDotNetClosestFacilityParametersPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilityParametersProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilityParametersPropertiesGenerated } =
        await import('./closestFacilityParametersProperties.gb');
    return await buildJsClosestFacilityParametersPropertiesGenerated(dotNetObject, layerId, viewId);
}
