
export async function buildDotNetVisualVariablesResultBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariablesResultBaseGenerated } = await import('./visualVariablesResultBase.gb');
    return await buildDotNetVisualVariablesResultBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariablesResultBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariablesResultBaseGenerated } = await import('./visualVariablesResultBase.gb');
    return await buildJsVisualVariablesResultBaseGenerated(dotNetObject, layerId, viewId);
}
