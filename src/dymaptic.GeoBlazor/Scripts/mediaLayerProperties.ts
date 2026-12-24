
export async function buildDotNetMediaLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMediaLayerPropertiesGenerated } = await import('./mediaLayerProperties.gb');
    return await buildDotNetMediaLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMediaLayerPropertiesGenerated } = await import('./mediaLayerProperties.gb');
    return await buildJsMediaLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
