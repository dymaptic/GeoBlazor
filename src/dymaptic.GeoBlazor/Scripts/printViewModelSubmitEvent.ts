
export async function buildDotNetPrintViewModelSubmitEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintViewModelSubmitEventGenerated } = await import('./printViewModelSubmitEvent.gb');
    return await buildDotNetPrintViewModelSubmitEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsPrintViewModelSubmitEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintViewModelSubmitEventGenerated } = await import('./printViewModelSubmitEvent.gb');
    return await buildJsPrintViewModelSubmitEventGenerated(dotNetObject, layerId, viewId);
}
