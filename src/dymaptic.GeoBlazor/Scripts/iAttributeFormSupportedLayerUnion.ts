
export async function buildDotNetIAttributeFormSupportedLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAttributeFormSupportedLayerUnionGenerated } =
        await import('./iAttributeFormSupportedLayerUnion.gb');
    return await buildDotNetIAttributeFormSupportedLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAttributeFormSupportedLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAttributeFormSupportedLayerUnionGenerated } =
        await import('./iAttributeFormSupportedLayerUnion.gb');
    return await buildJsIAttributeFormSupportedLayerUnionGenerated(dotNetObject, layerId, viewId);
}
