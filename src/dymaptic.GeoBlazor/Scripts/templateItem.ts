
export async function buildDotNetTemplateItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTemplateItemGenerated } = await import('./templateItem.gb');
    return await buildDotNetTemplateItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsTemplateItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTemplateItemGenerated } = await import('./templateItem.gb');
    return await buildJsTemplateItemGenerated(dotNetObject, layerId, viewId);
}
