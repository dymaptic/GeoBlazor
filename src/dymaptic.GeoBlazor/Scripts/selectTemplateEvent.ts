
export async function buildDotNetSelectTemplateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectTemplateEventGenerated } = await import('./selectTemplateEvent.gb');
    return await buildDotNetSelectTemplateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectTemplateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectTemplateEventGenerated } = await import('./selectTemplateEvent.gb');
    return await buildJsSelectTemplateEventGenerated(dotNetObject, layerId, viewId);
}
