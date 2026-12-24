
export async function buildDotNetIVersionAdapterVersionableItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIVersionAdapterVersionableItemGenerated } = await import('./iVersionAdapterVersionableItem.gb');
    return await buildDotNetIVersionAdapterVersionableItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsIVersionAdapterVersionableItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIVersionAdapterVersionableItemGenerated } = await import('./iVersionAdapterVersionableItem.gb');
    return await buildJsIVersionAdapterVersionableItemGenerated(dotNetObject, layerId, viewId);
}
