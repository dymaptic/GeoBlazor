
export async function buildDotNetRelatedInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelatedInfoGenerated } = await import('./relatedInfo.gb');
    return await buildDotNetRelatedInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsRelatedInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelatedInfoGenerated } = await import('./relatedInfo.gb');
    return await buildJsRelatedInfoGenerated(dotNetObject, layerId, viewId);
}
