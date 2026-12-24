
export async function buildDotNetISelectableLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISelectableLayerViewGenerated } = await import('./iSelectableLayerView.gb');
    return await buildDotNetISelectableLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsISelectableLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISelectableLayerViewGenerated } = await import('./iSelectableLayerView.gb');
    return await buildJsISelectableLayerViewGenerated(dotNetObject, layerId, viewId);
}
