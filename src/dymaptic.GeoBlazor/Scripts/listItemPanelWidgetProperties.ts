
export async function buildDotNetListItemPanelWidgetProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetListItemPanelWidgetPropertiesGenerated } = await import('./listItemPanelWidgetProperties.gb');
    return await buildDotNetListItemPanelWidgetPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsListItemPanelWidgetProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsListItemPanelWidgetPropertiesGenerated } = await import('./listItemPanelWidgetProperties.gb');
    return await buildJsListItemPanelWidgetPropertiesGenerated(dotNetObject, layerId, viewId);
}
