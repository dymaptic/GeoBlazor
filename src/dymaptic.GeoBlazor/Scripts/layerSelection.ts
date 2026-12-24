
export async function buildDotNetLayerSelection(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerSelectionGenerated } = await import('./layerSelection.gb');
    return await buildDotNetLayerSelectionGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerSelection(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerSelectionGenerated } = await import('./layerSelection.gb');
    return await buildJsLayerSelectionGenerated(dotNetObject, layerId, viewId);
}
