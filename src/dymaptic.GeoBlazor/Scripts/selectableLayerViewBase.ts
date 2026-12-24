
export async function buildDotNetSelectableLayerViewBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerViewBaseGenerated } = await import('./selectableLayerViewBase.gb');
    return await buildDotNetSelectableLayerViewBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerViewBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerViewBaseGenerated } = await import('./selectableLayerViewBase.gb');
    return await buildJsSelectableLayerViewBaseGenerated(dotNetObject, layerId, viewId);
}
