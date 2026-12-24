
export async function buildDotNetIViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIViewModelGenerated } = await import('./iViewModel.gb');
    return await buildDotNetIViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsIViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIViewModelGenerated } = await import('./iViewModel.gb');
    return await buildJsIViewModelGenerated(dotNetObject, layerId, viewId);
}
