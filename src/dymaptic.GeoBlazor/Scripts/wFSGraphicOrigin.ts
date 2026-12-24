
export async function buildDotNetWFSGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWFSGraphicOriginGenerated } = await import('./wFSGraphicOrigin.gb');
    return await buildDotNetWFSGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsWFSGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWFSGraphicOriginGenerated } = await import('./wFSGraphicOrigin.gb');
    return await buildJsWFSGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
