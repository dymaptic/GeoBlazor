export async function buildJsTableListListItemCreatedHandlerEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListListItemCreatedHandlerEventGenerated } = await import('./tableListListItemCreatedHandlerEvent.gb');
    return await buildJsTableListListItemCreatedHandlerEventGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetTableListListItemCreatedHandlerEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListListItemCreatedHandlerEventGenerated } = await import('./tableListListItemCreatedHandlerEvent.gb');
    return await buildDotNetTableListListItemCreatedHandlerEventGenerated(jsObject, layerId, viewId);
}
