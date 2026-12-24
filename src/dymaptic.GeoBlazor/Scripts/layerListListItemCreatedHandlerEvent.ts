
export async function buildJsLayerListListItemCreatedHandlerEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListListItemCreatedHandlerEventGenerated } = await import('./layerListListItemCreatedHandlerEvent.gb');
    return await buildJsLayerListListItemCreatedHandlerEventGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLayerListListItemCreatedHandlerEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerListListItemCreatedHandlerEventGenerated } = await import('./layerListListItemCreatedHandlerEvent.gb');
    return await buildDotNetLayerListListItemCreatedHandlerEventGenerated(jsObject, layerId, viewId);
}
