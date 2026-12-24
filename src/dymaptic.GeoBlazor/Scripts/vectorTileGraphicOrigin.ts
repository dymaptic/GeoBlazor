
export async function buildDotNetVectorTileGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVectorTileGraphicOriginGenerated } = await import('./vectorTileGraphicOrigin.gb');
    return await buildDotNetVectorTileGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsVectorTileGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVectorTileGraphicOriginGenerated } = await import('./vectorTileGraphicOrigin.gb');
    return await buildJsVectorTileGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
