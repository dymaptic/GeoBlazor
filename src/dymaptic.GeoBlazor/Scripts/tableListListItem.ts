
export async function buildDotNetTableListListItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListListItemGenerated } = await import('./tableListListItem.gb');
    return await buildDotNetTableListListItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListListItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListListItemGenerated } = await import('./tableListListItem.gb');
    return await buildJsTableListListItemGenerated(dotNetObject, layerId, viewId);
}
