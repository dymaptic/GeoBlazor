
export async function buildDotNetIElevationProfileLineUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIElevationProfileLineUnionGenerated } = await import('./iElevationProfileLineUnion.gb');
    return await buildDotNetIElevationProfileLineUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIElevationProfileLineUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIElevationProfileLineUnionGenerated } = await import('./iElevationProfileLineUnion.gb');
    return await buildJsIElevationProfileLineUnionGenerated(dotNetObject, layerId, viewId);
}
