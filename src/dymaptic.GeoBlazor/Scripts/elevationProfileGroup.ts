
export async function buildDotNetElevationProfileGroup(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileGroupGenerated } = await import('./elevationProfileGroup.gb');
    return await buildDotNetElevationProfileGroupGenerated(jsObject, layerId, viewId);
}

export async function buildJsElevationProfileGroup(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileGroupGenerated } = await import('./elevationProfileGroup.gb');
    return await buildJsElevationProfileGroupGenerated(dotNetObject, layerId, viewId);
}
