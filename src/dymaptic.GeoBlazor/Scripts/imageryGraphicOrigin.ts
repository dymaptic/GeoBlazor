
export async function buildDotNetImageryGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageryGraphicOriginGenerated } = await import('./imageryGraphicOrigin.gb');
    return await buildDotNetImageryGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsImageryGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageryGraphicOriginGenerated } = await import('./imageryGraphicOrigin.gb');
    return await buildJsImageryGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
