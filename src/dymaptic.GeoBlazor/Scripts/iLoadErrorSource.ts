
export async function buildDotNetILoadErrorSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILoadErrorSourceGenerated } = await import('./iLoadErrorSource.gb');
    return await buildDotNetILoadErrorSourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsILoadErrorSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILoadErrorSourceGenerated } = await import('./iLoadErrorSource.gb');
    return await buildJsILoadErrorSourceGenerated(dotNetObject, layerId, viewId);
}
