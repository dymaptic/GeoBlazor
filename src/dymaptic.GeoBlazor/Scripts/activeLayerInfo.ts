export async function buildJsActiveLayerInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsActiveLayerInfoGenerated} = await import('./activeLayerInfo.gb');
    return await buildJsActiveLayerInfoGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetActiveLayerInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetActiveLayerInfoGenerated} = await import('./activeLayerInfo.gb');
    return await buildDotNetActiveLayerInfoGenerated(jsObject, layerId, viewId);
}
