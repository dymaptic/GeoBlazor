
export async function buildDotNetOrientedImageryLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryLayerPropertiesGenerated } = await import('./orientedImageryLayerProperties.gb');
    return await buildDotNetOrientedImageryLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryLayerPropertiesGenerated } = await import('./orientedImageryLayerProperties.gb');
    return await buildJsOrientedImageryLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
