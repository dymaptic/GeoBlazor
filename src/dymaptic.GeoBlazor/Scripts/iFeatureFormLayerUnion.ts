
export async function buildDotNetIFeatureFormLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureFormLayerUnionGenerated } = await import('./iFeatureFormLayerUnion.gb');
    return await buildDotNetIFeatureFormLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureFormLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureFormLayerUnionGenerated } = await import('./iFeatureFormLayerUnion.gb');
    return await buildJsIFeatureFormLayerUnionGenerated(dotNetObject, layerId, viewId);
}
