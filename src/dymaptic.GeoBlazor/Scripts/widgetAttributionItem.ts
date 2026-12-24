
export async function buildDotNetWidgetAttributionItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWidgetAttributionItemGenerated } = await import('./widgetAttributionItem.gb');
    return await buildDotNetWidgetAttributionItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsWidgetAttributionItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWidgetAttributionItemGenerated } = await import('./widgetAttributionItem.gb');
    return await buildJsWidgetAttributionItemGenerated(dotNetObject, layerId, viewId);
}
