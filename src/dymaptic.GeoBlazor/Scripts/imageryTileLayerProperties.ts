
export async function buildDotNetImageryTileLayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageryTileLayerPropertiesGenerated } = await import('./imageryTileLayerProperties.gb');
    return await buildDotNetImageryTileLayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsImageryTileLayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageryTileLayerPropertiesGenerated } = await import('./imageryTileLayerProperties.gb');
    return await buildJsImageryTileLayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
