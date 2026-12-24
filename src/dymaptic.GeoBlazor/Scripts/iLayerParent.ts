
export async function buildDotNetILayerParent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILayerParentGenerated } = await import('./iLayerParent.gb');
    return await buildDotNetILayerParentGenerated(jsObject, layerId, viewId);
}

export async function buildJsILayerParent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayerParentGenerated } = await import('./iLayerParent.gb');
    return await buildJsILayerParentGenerated(dotNetObject, layerId, viewId);
}
