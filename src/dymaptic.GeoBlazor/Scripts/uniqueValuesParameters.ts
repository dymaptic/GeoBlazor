
export async function buildDotNetUniqueValuesParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUniqueValuesParametersGenerated } = await import('./uniqueValuesParameters.gb');
    return await buildDotNetUniqueValuesParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsUniqueValuesParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUniqueValuesParametersGenerated } = await import('./uniqueValuesParameters.gb');
    return await buildJsUniqueValuesParametersGenerated(dotNetObject, layerId, viewId);
}
