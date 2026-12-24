
export async function buildDotNetILayersMixin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILayersMixinGenerated } = await import('./iLayersMixin.gb');
    return await buildDotNetILayersMixinGenerated(jsObject, layerId, viewId);

}

export async function buildJsILayersMixin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILayersMixinGenerated } = await import('./iLayersMixin.gb');
    return await buildJsILayersMixinGenerated(dotNetObject, layerId, viewId);

}
