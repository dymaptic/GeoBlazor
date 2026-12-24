
export async function buildDotNetOpacitySliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetOpacitySliderPropertiesGenerated } = await import('./opacitySliderProperties.gb');
    return await buildDotNetOpacitySliderPropertiesGenerated(jsObject);
}

export async function buildJsOpacitySliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsOpacitySliderPropertiesGenerated } = await import('./opacitySliderProperties.gb');
    return await buildJsOpacitySliderPropertiesGenerated(dotNetObject);
}
