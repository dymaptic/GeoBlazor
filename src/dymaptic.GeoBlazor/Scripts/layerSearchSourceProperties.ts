
export async function buildDotNetLayerSearchSourceProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerSearchSourcePropertiesGenerated } = await import('./layerSearchSourceProperties.gb');
    return await buildDotNetLayerSearchSourcePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerSearchSourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerSearchSourcePropertiesGenerated } = await import('./layerSearchSourceProperties.gb');
    return await buildJsLayerSearchSourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
