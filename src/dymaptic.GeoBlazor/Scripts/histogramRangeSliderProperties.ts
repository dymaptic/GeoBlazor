
export async function buildDotNetHistogramRangeSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetHistogramRangeSliderPropertiesGenerated } = await import('./histogramRangeSliderProperties.gb');
    return await buildDotNetHistogramRangeSliderPropertiesGenerated(jsObject);
}

export async function buildJsHistogramRangeSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsHistogramRangeSliderPropertiesGenerated } = await import('./histogramRangeSliderProperties.gb');
    return await buildJsHistogramRangeSliderPropertiesGenerated(dotNetObject);
}
