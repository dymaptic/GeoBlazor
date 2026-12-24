export async function buildJsSwipeViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSwipeViewModelGenerated } = await import('./swipeViewModel.gb');
    return await buildJsSwipeViewModelGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetSwipeViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSwipeViewModelGenerated } = await import('./swipeViewModel.gb');
    return await buildDotNetSwipeViewModelGenerated(jsObject, layerId, viewId);
}
