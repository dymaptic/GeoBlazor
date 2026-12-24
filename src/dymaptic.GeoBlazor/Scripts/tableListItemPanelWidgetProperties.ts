
export async function buildDotNetTableListItemPanelWidgetProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListItemPanelWidgetPropertiesGenerated } =
        await import('./tableListItemPanelWidgetProperties.gb');
    return await buildDotNetTableListItemPanelWidgetPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListItemPanelWidgetProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListItemPanelWidgetPropertiesGenerated } =
        await import('./tableListItemPanelWidgetProperties.gb');
    return await buildJsTableListItemPanelWidgetPropertiesGenerated(dotNetObject, layerId, viewId);
}
