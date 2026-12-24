
export async function buildDotNetTemplateItemProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplateItemPropertiesGenerated } = await import('./templateItemProperties.gb');
    return await buildDotNetTemplateItemPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTemplateItemProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplateItemPropertiesGenerated } = await import('./templateItemProperties.gb');
    return await buildJsTemplateItemPropertiesGenerated(dotNetObject, layerId, viewId);
}
