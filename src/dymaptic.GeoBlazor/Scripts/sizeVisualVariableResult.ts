export async function buildJsSizeVisualVariableResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeVisualVariableResultGenerated } = await import('./sizeVisualVariableResult.gb');
    return await buildJsSizeVisualVariableResultGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSizeVisualVariableResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeVisualVariableResultGenerated } = await import('./sizeVisualVariableResult.gb');
    return await buildDotNetSizeVisualVariableResultGenerated(jsObject, layerId, viewId);
}
