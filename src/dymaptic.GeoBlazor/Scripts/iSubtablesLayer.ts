
export async function buildDotNetISubtablesLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISubtablesLayerGenerated } = await import('./iSubtablesLayer.gb');
    return await buildDotNetISubtablesLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsISubtablesLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISubtablesLayerGenerated } = await import('./iSubtablesLayer.gb');
    return await buildJsISubtablesLayerGenerated(dotNetObject, layerId, viewId);
}
