export async function buildDotNetParquetLayerInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParquetLayerInfoGenerated } = await import('./parquetLayerInfo.gb');
    return await buildDotNetParquetLayerInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsParquetLayerInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParquetLayerInfoGenerated } = await import('./parquetLayerInfo.gb');
    return await buildJsParquetLayerInfoGenerated(dotNetObject, layerId, viewId);
}
