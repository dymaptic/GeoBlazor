export async function buildJsRouteSolveResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRouteSolveResultGenerated } = await import('./routeSolveResult.gb');
    return await buildJsRouteSolveResultGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetRouteSolveResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRouteSolveResultGenerated } = await import('./routeSolveResult.gb');
    return await buildDotNetRouteSolveResultGenerated(jsObject, layerId, viewId);
}
