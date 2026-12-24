
export async function buildDotNetActiveLayerInfoProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetActiveLayerInfoPropertiesGenerated } = await import('./activeLayerInfoProperties.gb');
    return await buildDotNetActiveLayerInfoPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsActiveLayerInfoProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsActiveLayerInfoPropertiesGenerated } = await import('./activeLayerInfoProperties.gb');
    return await buildJsActiveLayerInfoPropertiesGenerated(dotNetObject, layerId, viewId);
}
