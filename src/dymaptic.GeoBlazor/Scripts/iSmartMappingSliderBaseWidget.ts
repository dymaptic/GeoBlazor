
export async function buildDotNetISmartMappingSliderBaseWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISmartMappingSliderBaseWidgetGenerated } = await import('./iSmartMappingSliderBaseWidget.gb');
    return await buildDotNetISmartMappingSliderBaseWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsISmartMappingSliderBaseWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISmartMappingSliderBaseWidgetGenerated } = await import('./iSmartMappingSliderBaseWidget.gb');
    return await buildJsISmartMappingSliderBaseWidgetGenerated(dotNetObject, layerId, viewId);
}
