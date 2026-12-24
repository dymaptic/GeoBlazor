
export async function buildDotNetSubtypeGroupGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeGroupGraphicOriginGenerated } = await import('./subtypeGroupGraphicOrigin.gb');
    return await buildDotNetSubtypeGroupGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeGroupGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypeGroupGraphicOriginGenerated } = await import('./subtypeGroupGraphicOrigin.gb');
    return await buildJsSubtypeGroupGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
