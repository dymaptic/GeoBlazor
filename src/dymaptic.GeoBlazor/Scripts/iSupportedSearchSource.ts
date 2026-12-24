
export async function buildDotNetISupportedSearchSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISupportedSearchSourceGenerated } = await import('./iSupportedSearchSource.gb');
    return await buildDotNetISupportedSearchSourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsISupportedSearchSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISupportedSearchSourceGenerated } = await import('./iSupportedSearchSource.gb');
    return await buildJsISupportedSearchSourceGenerated(dotNetObject, layerId, viewId);
}
