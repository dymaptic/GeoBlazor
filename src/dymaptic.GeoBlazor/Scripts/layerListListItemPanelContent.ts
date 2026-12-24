export async function buildDotNetLayerListListItemPanelContent(jsObject: any): Promise<any> {
    const { buildDotNetLayerListListItemPanelContentGenerated } = await import('./layerListListItemPanelContent.gb');
    return await buildDotNetLayerListListItemPanelContentGenerated(jsObject);
}

export async function buildJsLayerListListItemPanelContent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListListItemPanelContentGenerated } = await import('./layerListListItemPanelContent.gb');
    return await buildJsLayerListListItemPanelContentGenerated(dotNetObject, layerId, viewId);
}
