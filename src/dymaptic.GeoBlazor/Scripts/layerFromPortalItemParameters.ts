
export async function buildDotNetLayerFromPortalItemParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerFromPortalItemParametersGenerated } = await import('./layerFromPortalItemParameters.gb');
    return await buildDotNetLayerFromPortalItemParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerFromPortalItemParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerFromPortalItemParametersGenerated } = await import('./layerFromPortalItemParameters.gb');
    return await buildJsLayerFromPortalItemParametersGenerated(dotNetObject, layerId, viewId);
}
