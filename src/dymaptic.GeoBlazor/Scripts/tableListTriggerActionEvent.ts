
export async function buildDotNetTableListTriggerActionEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListTriggerActionEventGenerated } = await import('./tableListTriggerActionEvent.gb');
    return await buildDotNetTableListTriggerActionEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListTriggerActionEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListTriggerActionEventGenerated } = await import('./tableListTriggerActionEvent.gb');
    return await buildJsTableListTriggerActionEventGenerated(dotNetObject, layerId, viewId);
}
