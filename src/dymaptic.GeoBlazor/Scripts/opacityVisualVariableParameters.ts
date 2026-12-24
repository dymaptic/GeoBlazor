
export async function buildDotNetOpacityVisualVariableParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOpacityVisualVariableParametersGenerated } =
        await import('./opacityVisualVariableParameters.gb');
    return await buildDotNetOpacityVisualVariableParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsOpacityVisualVariableParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOpacityVisualVariableParametersGenerated } = await import('./opacityVisualVariableParameters.gb');
    return await buildJsOpacityVisualVariableParametersGenerated(dotNetObject, layerId, viewId);
}
