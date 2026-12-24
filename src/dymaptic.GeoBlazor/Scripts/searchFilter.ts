
export async function buildDotNetSearchFilter(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchFilterGenerated } = await import('./searchFilter.gb');
    return await buildDotNetSearchFilterGenerated(jsObject, layerId, viewId);
}

export async function buildJsSearchFilter(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchFilterGenerated } = await import('./searchFilter.gb');
    return await buildJsSearchFilterGenerated(dotNetObject, layerId, viewId);
}
