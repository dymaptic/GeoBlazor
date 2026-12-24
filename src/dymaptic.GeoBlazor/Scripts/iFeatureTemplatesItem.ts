
export async function buildDotNetIFeatureTemplatesItem(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFeatureTemplatesItemGenerated } = await import('./iFeatureTemplatesItem.gb');
    return await buildDotNetIFeatureTemplatesItemGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFeatureTemplatesItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFeatureTemplatesItemGenerated } = await import('./iFeatureTemplatesItem.gb');
    return await buildJsIFeatureTemplatesItemGenerated(dotNetObject, layerId, viewId);
}
