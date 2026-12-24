
export async function buildDotNetParquetPortalItemData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParquetPortalItemDataGenerated } = await import('./parquetPortalItemData.gb');
    return await buildDotNetParquetPortalItemDataGenerated(jsObject, layerId, viewId);
}

export async function buildJsParquetPortalItemData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParquetPortalItemDataGenerated } = await import('./parquetPortalItemData.gb');
    return await buildJsParquetPortalItemDataGenerated(dotNetObject, layerId, viewId);
}
