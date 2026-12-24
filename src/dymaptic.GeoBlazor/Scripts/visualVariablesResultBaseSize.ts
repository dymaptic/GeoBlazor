
export async function buildDotNetVisualVariablesResultBaseSize(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVisualVariablesResultBaseSizeGenerated } = await import('./visualVariablesResultBaseSize.gb');
    return await buildDotNetVisualVariablesResultBaseSizeGenerated(jsObject, layerId, viewId);
}

export async function buildJsVisualVariablesResultBaseSize(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVisualVariablesResultBaseSizeGenerated } = await import('./visualVariablesResultBaseSize.gb');
    return await buildJsVisualVariablesResultBaseSizeGenerated(dotNetObject, layerId, viewId);
}
