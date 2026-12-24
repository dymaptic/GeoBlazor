
export async function buildDotNetRasterUniqueValuesResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterUniqueValuesResultGenerated } = await import('./rasterUniqueValuesResult.gb');
    return await buildDotNetRasterUniqueValuesResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterUniqueValuesResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterUniqueValuesResultGenerated } = await import('./rasterUniqueValuesResult.gb');
    return await buildJsRasterUniqueValuesResultGenerated(dotNetObject, layerId, viewId);
}
