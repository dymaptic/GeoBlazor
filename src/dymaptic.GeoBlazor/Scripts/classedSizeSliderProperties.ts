
export async function buildDotNetClassedSizeSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetClassedSizeSliderPropertiesGenerated } = await import('./classedSizeSliderProperties.gb');
    return await buildDotNetClassedSizeSliderPropertiesGenerated(jsObject);
}

export async function buildJsClassedSizeSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsClassedSizeSliderPropertiesGenerated } = await import('./classedSizeSliderProperties.gb');
    return await buildJsClassedSizeSliderPropertiesGenerated(dotNetObject);
}
