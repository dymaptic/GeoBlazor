
export async function buildDotNetITemporalLayer(jsObject: any): Promise<any> {
    const { buildDotNetITemporalLayerGenerated } = await import('./iTemporalLayer.gb');
    return await buildDotNetITemporalLayerGenerated(jsObject);
}

export async function buildJsITemporalLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsITemporalLayerGenerated } = await import('./iTemporalLayer.gb');
    return await buildJsITemporalLayerGenerated(dotNetObject, layerId, viewId);
}
