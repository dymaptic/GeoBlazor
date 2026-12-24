
export async function buildDotNetTileGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTileGraphicOriginGenerated } = await import('./tileGraphicOrigin.gb');
    return await buildDotNetTileGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsTileGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTileGraphicOriginGenerated } = await import('./tileGraphicOrigin.gb');
    return await buildJsTileGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
