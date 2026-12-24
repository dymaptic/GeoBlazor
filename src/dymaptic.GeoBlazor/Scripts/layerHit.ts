
export async function buildDotNetLayerHit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetLayerHitGenerated } = await import('./layerHit.gb');
    return await buildDotNetLayerHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerHit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsLayerHitGenerated } = await import('./layerHit.gb');
    return await buildJsLayerHitGenerated(dotNetObject, layerId, viewId);
}
