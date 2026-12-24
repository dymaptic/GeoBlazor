
export async function buildDotNetPrintViewModelCompleteEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintViewModelCompleteEventGenerated } = await import('./printViewModelCompleteEvent.gb');
    return await buildDotNetPrintViewModelCompleteEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsPrintViewModelCompleteEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintViewModelCompleteEventGenerated } = await import('./printViewModelCompleteEvent.gb');
    return await buildJsPrintViewModelCompleteEventGenerated(dotNetObject, layerId, viewId);
}
