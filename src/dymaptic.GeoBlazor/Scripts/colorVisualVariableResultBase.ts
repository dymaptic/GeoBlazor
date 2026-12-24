export async function buildDotNetColorVisualVariableResultBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetColorVisualVariableResultBaseGenerated } = await import('./colorVisualVariableResultBase.gb');
    return await buildDotNetColorVisualVariableResultBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsColorVisualVariableResultBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsColorVisualVariableResultBaseGenerated } = await import('./colorVisualVariableResultBase.gb');
    return await buildJsColorVisualVariableResultBaseGenerated(dotNetObject, layerId, viewId);
}
