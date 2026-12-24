
export async function buildDotNetTableListViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListViewModelPropertiesGenerated } = await import('./tableListViewModelProperties.gb');
    return await buildDotNetTableListViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListViewModelPropertiesGenerated } = await import('./tableListViewModelProperties.gb');
    return await buildJsTableListViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
