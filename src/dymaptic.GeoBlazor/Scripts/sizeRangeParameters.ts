
export async function buildDotNetSizeRangeParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeRangeParametersGenerated } = await import('./sizeRangeParameters.gb');
    return await buildDotNetSizeRangeParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsSizeRangeParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeRangeParametersGenerated } = await import('./sizeRangeParameters.gb');
    return await buildJsSizeRangeParametersGenerated(dotNetObject, layerId, viewId);
}
