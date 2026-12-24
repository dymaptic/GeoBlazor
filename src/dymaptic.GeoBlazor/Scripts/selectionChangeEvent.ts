
export async function buildDotNetSelectionChangeEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSelectionChangeEventGenerated } = await import('./selectionChangeEvent.gb');
    return await buildDotNetSelectionChangeEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsSelectionChangeEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSelectionChangeEventGenerated } = await import('./selectionChangeEvent.gb');
    return await buildJsSelectionChangeEventGenerated(dotNetObject, layerId, viewId);
}
