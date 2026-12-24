
export async function buildDotNetElevationProfileResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileResultGenerated } = await import('./elevationProfileResult.gb');
    return await buildDotNetElevationProfileResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileResultGenerated } = await import('./elevationProfileResult.gb');
    return await buildJsElevationProfileResultGenerated(dotNetObject, layerId, viewId);
}
