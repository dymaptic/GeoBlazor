
export async function buildDotNetColorVisualVariableParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorVisualVariableParametersGenerated } = await import('./colorVisualVariableParameters.gb');
    return await buildDotNetColorVisualVariableParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorVisualVariableParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorVisualVariableParametersGenerated } = await import('./colorVisualVariableParameters.gb');
    return await buildJsColorVisualVariableParametersGenerated(dotNetObject, layerId, viewId);
}
