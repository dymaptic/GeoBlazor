
export async function buildDotNetKMLGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKMLGraphicOriginGenerated } = await import('./kMLGraphicOrigin.gb');
    return await buildDotNetKMLGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsKMLGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKMLGraphicOriginGenerated } = await import('./kMLGraphicOrigin.gb');
    return await buildJsKMLGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
