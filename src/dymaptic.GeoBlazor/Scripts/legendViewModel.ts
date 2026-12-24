export async function buildJsLegendViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsLegendViewModelGenerated} = await import('./legendViewModel.gb');
    return await buildJsLegendViewModelGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLegendViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetLegendViewModelGenerated} = await import('./legendViewModel.gb');
    return await buildDotNetLegendViewModelGenerated(jsObject, layerId, viewId);
}
