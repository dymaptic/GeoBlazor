
export async function buildDotNetIElevationProfileAnalysisProfile(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIElevationProfileAnalysisProfileGenerated } =
        await import('./iElevationProfileAnalysisProfile.gb');
    return await buildDotNetIElevationProfileAnalysisProfileGenerated(jsObject, layerId, viewId);
}

export async function buildJsIElevationProfileAnalysisProfile(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIElevationProfileAnalysisProfileGenerated } = await import('./iElevationProfileAnalysisProfile.gb');
    return await buildJsIElevationProfileAnalysisProfileGenerated(dotNetObject, layerId, viewId);
}
