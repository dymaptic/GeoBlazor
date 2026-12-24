
export async function buildDotNetTimeSliderViewModelProperties(jsObject: any): Promise<any> {
    const { buildDotNetTimeSliderViewModelPropertiesGenerated } = await import('./timeSliderViewModelProperties.gb');
    return await buildDotNetTimeSliderViewModelPropertiesGenerated(jsObject);
}

export async function buildJsTimeSliderViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeSliderViewModelPropertiesGenerated } = await import('./timeSliderViewModelProperties.gb');
    return await buildJsTimeSliderViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
