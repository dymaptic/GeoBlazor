
export async function buildDotNetVisualVariablesResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariablesResultGenerated } = await import('./visualVariablesResult.gb');
    return await buildDotNetVisualVariablesResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariablesResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariablesResultGenerated } = await import('./visualVariablesResult.gb');
    return await buildJsVisualVariablesResultGenerated(dotNetObject, layerId, viewId);
}
