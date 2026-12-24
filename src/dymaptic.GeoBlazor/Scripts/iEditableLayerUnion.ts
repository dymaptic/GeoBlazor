
export async function buildDotNetIEditableLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIEditableLayerUnionGenerated } = await import('./iEditableLayerUnion.gb');
    return await buildDotNetIEditableLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIEditableLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIEditableLayerUnionGenerated } = await import('./iEditableLayerUnion.gb');
    return await buildJsIEditableLayerUnionGenerated(dotNetObject, layerId, viewId);
}
