
export async function buildDotNetRasterUniqueValuesParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterUniqueValuesParametersGenerated } = await import('./rasterUniqueValuesParameters.gb');
    return await buildDotNetRasterUniqueValuesParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterUniqueValuesParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterUniqueValuesParametersGenerated } = await import('./rasterUniqueValuesParameters.gb');
    return await buildJsRasterUniqueValuesParametersGenerated(dotNetObject, layerId, viewId);
}
