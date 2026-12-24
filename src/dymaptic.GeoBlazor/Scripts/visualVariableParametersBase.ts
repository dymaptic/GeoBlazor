
export async function buildDotNetVisualVariableParametersBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariableParametersBaseGenerated } = await import('./visualVariableParametersBase.gb');
    return await buildDotNetVisualVariableParametersBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariableParametersBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariableParametersBaseGenerated } = await import('./visualVariableParametersBase.gb');
    return await buildJsVisualVariableParametersBaseGenerated(dotNetObject, layerId, viewId);
}
