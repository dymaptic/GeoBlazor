// override generated code in this file

export async function buildJsBaseElevationLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBaseElevationLayerGenerated } = await import('./baseElevationLayer.gb');

    return await buildJsBaseElevationLayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetBaseElevationLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBaseElevationLayerGenerated } = await import('./baseElevationLayer.gb');
    return await buildDotNetBaseElevationLayerGenerated(jsObject, layerId, viewId);
}
