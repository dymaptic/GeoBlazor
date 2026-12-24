
export async function buildDotNetSizeSliderViewModelProperties(jsObject: any): Promise<any> {
    const { buildDotNetSizeSliderViewModelPropertiesGenerated } = await import('./sizeSliderViewModelProperties.gb');
    return await buildDotNetSizeSliderViewModelPropertiesGenerated(jsObject);
}

export async function buildJsSizeSliderViewModelProperties(dotNetObject: any): Promise<any> {
    const { buildJsSizeSliderViewModelPropertiesGenerated } = await import('./sizeSliderViewModelProperties.gb');
    return await buildJsSizeSliderViewModelPropertiesGenerated(dotNetObject);
}
