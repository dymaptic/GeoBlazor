export async function buildDotNetUIFind(jsObject: any): Promise<any> {
    const { buildDotNetUIFindGenerated } = await import('./uIFind.gb');
    return await buildDotNetUIFindGenerated(jsObject);
}

export async function buildJsUIFind(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsUIFindGenerated } = await import('./uIFind.gb');
    return await buildJsUIFindGenerated(dotNetObject, layerId, viewId);
}
