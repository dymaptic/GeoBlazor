export async function buildJsMeasurementViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMeasurementViewModelGenerated } = await import('./measurementViewModel.gb');
    return await buildJsMeasurementViewModelGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetMeasurementViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMeasurementViewModelGenerated } = await import('./measurementViewModel.gb');
    return await buildDotNetMeasurementViewModelGenerated(jsObject, layerId, viewId);
}
