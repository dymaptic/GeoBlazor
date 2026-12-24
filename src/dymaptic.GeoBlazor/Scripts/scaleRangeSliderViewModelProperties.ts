
export async function buildDotNetScaleRangeSliderViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetScaleRangeSliderViewModelPropertiesGenerated } =
        await import('./scaleRangeSliderViewModelProperties.gb');
    return await buildDotNetScaleRangeSliderViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsScaleRangeSliderViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsScaleRangeSliderViewModelPropertiesGenerated } =
        await import('./scaleRangeSliderViewModelProperties.gb');
    return await buildJsScaleRangeSliderViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
