
export async function buildDotNetVersioningStateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersioningStateEventGenerated } = await import('./versioningStateEvent.gb');
    return await buildDotNetVersioningStateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersioningStateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersioningStateEventGenerated } = await import('./versioningStateEvent.gb');
    return await buildJsVersioningStateEventGenerated(dotNetObject, layerId, viewId);
}
