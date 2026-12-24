// override generated code in this file
export async function buildDotNetSliderViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliderViewModelGenerated } = await import('./sliderViewModel.gb');
    return await buildDotNetSliderViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliderViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliderViewModelGenerated } = await import('./sliderViewModel.gb');
    return await buildJsSliderViewModelGenerated(dotNetObject, layerId, viewId);
}
