
export async function buildDotNetHeatmapSliderProperties(jsObject: any): Promise<any> {
    const { buildDotNetHeatmapSliderPropertiesGenerated } = await import('./heatmapSliderProperties.gb');
    return await buildDotNetHeatmapSliderPropertiesGenerated(jsObject);
}

export async function buildJsHeatmapSliderProperties(dotNetObject: any): Promise<any> {
    const { buildJsHeatmapSliderPropertiesGenerated } = await import('./heatmapSliderProperties.gb');
    return await buildJsHeatmapSliderPropertiesGenerated(dotNetObject);
}
