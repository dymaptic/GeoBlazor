
export async function buildDotNetILayerListNextItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILayerListNextItemGenerated } = await import('./iLayerListNextItem.gb');
    return await buildDotNetILayerListNextItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsILayerListNextItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayerListNextItemGenerated } = await import('./iLayerListNextItem.gb');
    return await buildJsILayerListNextItemGenerated(dotNetObject, layerId, viewId);
}
