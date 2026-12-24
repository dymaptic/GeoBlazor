
export async function buildDotNetPointCloudGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPointCloudGraphicOriginGenerated } = await import('./pointCloudGraphicOrigin.gb');
    return await buildDotNetPointCloudGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsPointCloudGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPointCloudGraphicOriginGenerated } = await import('./pointCloudGraphicOrigin.gb');
    return await buildJsPointCloudGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
