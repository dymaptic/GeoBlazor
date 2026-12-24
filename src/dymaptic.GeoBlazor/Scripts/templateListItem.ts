
export async function buildDotNetTemplateListItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplateListItemGenerated } = await import('./templateListItem.gb');
    return await buildDotNetTemplateListItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsTemplateListItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplateListItemGenerated } = await import('./templateListItem.gb');
    return await buildJsTemplateListItemGenerated(dotNetObject, layerId, viewId);
}
