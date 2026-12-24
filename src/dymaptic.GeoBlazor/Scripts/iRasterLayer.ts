
export async function buildDotNetIRasterLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIRasterLayerGenerated } = await import('./iRasterLayer.gb');
    return await buildDotNetIRasterLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsIRasterLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIRasterLayerGenerated } = await import('./iRasterLayer.gb');
    return await buildJsIRasterLayerGenerated(dotNetObject, layerId, viewId);
}
