
export async function buildDotNetColorSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetColorSliderPropertiesGenerated } = await import('./colorSliderProperties.gb');
    return await buildDotNetColorSliderPropertiesGenerated(jsObject);
}

export async function buildJsColorSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsColorSliderPropertiesGenerated } = await import('./colorSliderProperties.gb');
    return await buildJsColorSliderPropertiesGenerated(dotNetObject);
}
