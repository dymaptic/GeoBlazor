
export async function buildDotNetParquetGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParquetGraphicOriginGenerated } = await import('./parquetGraphicOrigin.gb');
    return await buildDotNetParquetGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsParquetGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParquetGraphicOriginGenerated } = await import('./parquetGraphicOrigin.gb');
    return await buildJsParquetGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
