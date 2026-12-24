
export async function buildDotNetImageryTileGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageryTileGraphicOriginGenerated } = await import('./imageryTileGraphicOrigin.gb');
    return await buildDotNetImageryTileGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsImageryTileGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageryTileGraphicOriginGenerated } = await import('./imageryTileGraphicOrigin.gb');
    return await buildJsImageryTileGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
