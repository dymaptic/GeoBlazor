
export async function buildDotNetSelectableLayerViewWithGraphics(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectableLayerViewWithGraphicsGenerated } =
        await import('./selectableLayerViewWithGraphics.gb');
    return await buildDotNetSelectableLayerViewWithGraphicsGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectableLayerViewWithGraphics(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectableLayerViewWithGraphicsGenerated } = await import('./selectableLayerViewWithGraphics.gb');
    return await buildJsSelectableLayerViewWithGraphicsGenerated(dotNetObject, layerId, viewId);
}
