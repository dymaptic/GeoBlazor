
export async function buildDotNetColorSizeSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetColorSizeSliderPropertiesGenerated } = await import('./colorSizeSliderProperties.gb');
    return await buildDotNetColorSizeSliderPropertiesGenerated(jsObject);
}

export async function buildJsColorSizeSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsColorSizeSliderPropertiesGenerated } = await import('./colorSizeSliderProperties.gb');
    return await buildJsColorSizeSliderPropertiesGenerated(dotNetObject);
}
