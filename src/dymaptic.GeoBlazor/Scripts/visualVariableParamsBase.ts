
export async function buildDotNetVisualVariableParamsBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariableParamsBaseGenerated } = await import('./visualVariableParamsBase.gb');
    return await buildDotNetVisualVariableParamsBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariableParamsBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariableParamsBaseGenerated } = await import('./visualVariableParamsBase.gb');
    return await buildJsVisualVariableParamsBaseGenerated(dotNetObject, layerId, viewId);
}
