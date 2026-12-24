
export async function buildDotNetLayerSelectionChange(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerSelectionChangeGenerated } = await import('./layerSelectionChange.gb');
    return await buildDotNetLayerSelectionChangeGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerSelectionChange(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerSelectionChangeGenerated } = await import('./layerSelectionChange.gb');
    return await buildJsLayerSelectionChangeGenerated(dotNetObject, layerId, viewId);
}
