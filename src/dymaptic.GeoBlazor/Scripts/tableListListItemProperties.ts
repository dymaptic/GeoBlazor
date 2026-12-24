
export async function buildDotNetTableListListItemProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListListItemPropertiesGenerated } = await import('./tableListListItemProperties.gb');
    return await buildDotNetTableListListItemPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListListItemProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListListItemPropertiesGenerated } = await import('./tableListListItemProperties.gb');
    return await buildJsTableListListItemPropertiesGenerated(dotNetObject, layerId, viewId);
}
