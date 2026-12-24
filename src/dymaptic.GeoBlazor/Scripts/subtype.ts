export async function buildJsSubtype(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsSubtypeGenerated } = await import('./subtype.gb');
    return await buildJsSubtypeGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetSubtype(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeGenerated } = await import('./subtype.gb');
    return await buildDotNetSubtypeGenerated(jsObject, layerId, viewId);
}
