export async function buildDotNetElevationProfileLineQuery(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileLineQueryGenerated } = await import('./elevationProfileLineQuery.gb');
    return await buildDotNetElevationProfileLineQueryGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileLineQuery(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileLineQueryGenerated } = await import('./elevationProfileLineQuery.gb');
    return await buildJsElevationProfileLineQueryGenerated(dotNetObject, layerId, viewId);
}
