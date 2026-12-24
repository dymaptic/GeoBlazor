
export async function buildDotNetTemplateListItemProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplateListItemPropertiesGenerated } = await import('./templateListItemProperties.gb');
    return await buildDotNetTemplateListItemPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTemplateListItemProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplateListItemPropertiesGenerated } = await import('./templateListItemProperties.gb');
    return await buildJsTemplateListItemPropertiesGenerated(dotNetObject, layerId, viewId);
}
