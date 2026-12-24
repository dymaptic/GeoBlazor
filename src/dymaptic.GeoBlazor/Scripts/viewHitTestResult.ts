export async function buildDotNetViewHitTestResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewHitTestResultGenerated } = await import('./viewHitTestResult.gb');
    return await buildDotNetViewHitTestResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewHitTestResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewHitTestResultGenerated } = await import('./viewHitTestResult.gb');
    return await buildJsViewHitTestResultGenerated(dotNetObject, layerId, viewId);
}
