
export async function buildDotNetClassedColorSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetClassedColorSliderPropertiesGenerated } = await import('./classedColorSliderProperties.gb');
    return await buildDotNetClassedColorSliderPropertiesGenerated(jsObject);
}

export async function buildJsClassedColorSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsClassedColorSliderPropertiesGenerated } = await import('./classedColorSliderProperties.gb');
    return await buildJsClassedColorSliderPropertiesGenerated(dotNetObject);
}
