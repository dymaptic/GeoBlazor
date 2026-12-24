
export async function buildDotNetBinaryColorSizeSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetBinaryColorSizeSliderPropertiesGenerated } =
        await import('./binaryColorSizeSliderProperties.gb');
    return await buildDotNetBinaryColorSizeSliderPropertiesGenerated(jsObject);
}

export async function buildJsBinaryColorSizeSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsBinaryColorSizeSliderPropertiesGenerated } = await import('./binaryColorSizeSliderProperties.gb');
    return await buildJsBinaryColorSizeSliderPropertiesGenerated(dotNetObject);
}
