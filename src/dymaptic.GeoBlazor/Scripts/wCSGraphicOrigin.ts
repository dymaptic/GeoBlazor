
export async function buildDotNetWCSGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWCSGraphicOriginGenerated } = await import('./wCSGraphicOrigin.gb');
    return await buildDotNetWCSGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsWCSGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWCSGraphicOriginGenerated } = await import('./wCSGraphicOrigin.gb');
    return await buildJsWCSGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
