
export async function buildDotNetSizeSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetSizeSliderPropertiesGenerated } = await import('./sizeSliderProperties.gb');
    return await buildDotNetSizeSliderPropertiesGenerated(jsObject);
}

export async function buildJsSizeSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsSizeSliderPropertiesGenerated } = await import('./sizeSliderProperties.gb');
    return await buildJsSizeSliderPropertiesGenerated(dotNetObject);
}
