
export async function buildDotNetServiceAreaSolveResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetServiceAreaSolveResultGenerated } = await import('./serviceAreaSolveResult.gb');
    return await buildDotNetServiceAreaSolveResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsServiceAreaSolveResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsServiceAreaSolveResultGenerated } = await import('./serviceAreaSolveResult.gb');
    return await buildJsServiceAreaSolveResultGenerated(dotNetObject, layerId, viewId);
}
