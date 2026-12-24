
export async function buildDotNetAttributeFormSupportedLayerInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttributeFormSupportedLayerInfoGenerated } =
        await import('./attributeFormSupportedLayerInfo.gb');
    return await buildDotNetAttributeFormSupportedLayerInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttributeFormSupportedLayerInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttributeFormSupportedLayerInfoGenerated } = await import('./attributeFormSupportedLayerInfo.gb');
    return await buildJsAttributeFormSupportedLayerInfoGenerated(dotNetObject, layerId, viewId);
}
