export async function buildJsTileMatrixSet(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTileMatrixSetGenerated } = await import('./tileMatrixSet.gb');
    return await buildJsTileMatrixSetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetTileMatrixSet(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTileMatrixSetGenerated } = await import('./tileMatrixSet.gb');
    return await buildDotNetTileMatrixSetGenerated(jsObject, layerId, viewId);
}
