export async function buildDotNetIParquetDataUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIParquetDataUnionGenerated } = await import('./iParquetDataUnion.gb');
    return await buildDotNetIParquetDataUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIParquetDataUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIParquetDataUnionGenerated } = await import('./iParquetDataUnion.gb');
    return await buildJsIParquetDataUnionGenerated(dotNetObject, layerId, viewId);
}
