
export async function buildDotNetWCSLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWCSLayerPropertiesGenerated } = await import('./wCSLayerProperties.gb');
    return await buildDotNetWCSLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsWCSLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWCSLayerPropertiesGenerated } = await import('./wCSLayerProperties.gb');
    return await buildJsWCSLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
