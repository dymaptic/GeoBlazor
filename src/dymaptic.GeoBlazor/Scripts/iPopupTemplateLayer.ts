export async function buildDotNetIPopupTemplateLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIPopupTemplateLayerGenerated } = await import('./iPopupTemplateLayer.gb');
    return await buildDotNetIPopupTemplateLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIPopupTemplateLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIPopupTemplateLayerGenerated } = await import('./iPopupTemplateLayer.gb');
    return await buildJsIPopupTemplateLayerGenerated(dotNetObject, layerId, viewId);

}
