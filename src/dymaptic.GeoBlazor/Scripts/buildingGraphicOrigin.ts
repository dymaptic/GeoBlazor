
export async function buildDotNetBuildingGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBuildingGraphicOriginGenerated } = await import('./buildingGraphicOrigin.gb');
    return await buildDotNetBuildingGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsBuildingGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBuildingGraphicOriginGenerated } = await import('./buildingGraphicOrigin.gb');
    return await buildJsBuildingGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
