
export async function buildDotNetVisualVariablesParamsBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariablesParamsBaseGenerated } = await import('./visualVariablesParamsBase.gb');
    return await buildDotNetVisualVariablesParamsBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariablesParamsBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariablesParamsBaseGenerated } = await import('./visualVariablesParamsBase.gb');
    return await buildJsVisualVariablesParamsBaseGenerated(dotNetObject, layerId, viewId);
}
