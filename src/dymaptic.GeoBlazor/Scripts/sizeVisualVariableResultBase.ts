
export async function buildDotNetSizeVisualVariableResultBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSizeVisualVariableResultBaseGenerated } = await import('./sizeVisualVariableResultBase.gb');
    return await buildDotNetSizeVisualVariableResultBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsSizeVisualVariableResultBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSizeVisualVariableResultBaseGenerated } = await import('./sizeVisualVariableResultBase.gb');
    return await buildJsSizeVisualVariableResultBaseGenerated(dotNetObject, layerId, viewId);
}
