export async function buildJsLayerListTriggerActionEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsLayerListTriggerActionEventGenerated} = await import('./layerListTriggerActionEvent.gb');
    return await buildJsLayerListTriggerActionEventGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLayerListTriggerActionEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetLayerListTriggerActionEventGenerated} = await import('./layerListTriggerActionEvent.gb');
    return await buildDotNetLayerListTriggerActionEventGenerated(jsObject, layerId, viewId);
}
