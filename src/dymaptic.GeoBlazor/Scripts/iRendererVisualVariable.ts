
export async function buildDotNetIRendererVisualVariable(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIRendererVisualVariableGenerated } = await import('./iRendererVisualVariable.gb');
    return await buildDotNetIRendererVisualVariableGenerated(jsObject, layerId, viewId);
}

export async function buildJsIRendererVisualVariable(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIRendererVisualVariableGenerated } = await import('./iRendererVisualVariable.gb');
    return await buildJsIRendererVisualVariableGenerated(dotNetObject, layerId, viewId);
}
