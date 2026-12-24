
export async function buildDotNetClosestFacilitySolveResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClosestFacilitySolveResultGenerated } = await import('./closestFacilitySolveResult.gb');
    return await buildDotNetClosestFacilitySolveResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsClosestFacilitySolveResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClosestFacilitySolveResultGenerated } = await import('./closestFacilitySolveResult.gb');
    return await buildJsClosestFacilitySolveResultGenerated(dotNetObject, layerId, viewId);
}
