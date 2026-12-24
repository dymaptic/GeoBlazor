
export async function buildDotNetStreamGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetStreamGraphicOriginGenerated } = await import('./streamGraphicOrigin.gb');
    return await buildDotNetStreamGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsStreamGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsStreamGraphicOriginGenerated } = await import('./streamGraphicOrigin.gb');
    return await buildJsStreamGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
