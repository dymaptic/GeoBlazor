
export async function buildDotNetSelectEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectEventGenerated } = await import('./selectEvent.gb');
    return await buildDotNetSelectEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectEventGenerated } = await import('./selectEvent.gb');
    return await buildJsSelectEventGenerated(dotNetObject, layerId, viewId);
}
