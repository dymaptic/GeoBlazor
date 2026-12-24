
export async function buildDotNetRasterPresetRendererProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRasterPresetRendererPropertiesGenerated } = await import('./rasterPresetRendererProperties.gb');
    return await buildDotNetRasterPresetRendererPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterPresetRendererProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRasterPresetRendererPropertiesGenerated } = await import('./rasterPresetRendererProperties.gb');
    return await buildJsRasterPresetRendererPropertiesGenerated(dotNetObject, layerId, viewId);
}
