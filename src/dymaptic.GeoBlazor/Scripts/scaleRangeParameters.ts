
export async function buildDotNetScaleRangeParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetScaleRangeParametersGenerated } = await import('./scaleRangeParameters.gb');
    return await buildDotNetScaleRangeParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsScaleRangeParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsScaleRangeParametersGenerated } = await import('./scaleRangeParameters.gb');
    return await buildJsScaleRangeParametersGenerated(dotNetObject, layerId, viewId);
}
