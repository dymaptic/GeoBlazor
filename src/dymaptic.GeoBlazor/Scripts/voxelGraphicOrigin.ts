
export async function buildDotNetVoxelGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVoxelGraphicOriginGenerated } = await import('./voxelGraphicOrigin.gb');
    return await buildDotNetVoxelGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsVoxelGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVoxelGraphicOriginGenerated } = await import('./voxelGraphicOrigin.gb');
    return await buildJsVoxelGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
