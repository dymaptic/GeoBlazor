
export async function buildDotNetOrientedImageryGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryGraphicOriginGenerated } = await import('./orientedImageryGraphicOrigin.gb');
    return await buildDotNetOrientedImageryGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryGraphicOriginGenerated } = await import('./orientedImageryGraphicOrigin.gb');
    return await buildJsOrientedImageryGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
