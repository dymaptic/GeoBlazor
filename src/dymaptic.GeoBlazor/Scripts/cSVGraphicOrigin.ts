
export async function buildDotNetCSVGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCSVGraphicOriginGenerated } = await import('./cSVGraphicOrigin.gb');
    return await buildDotNetCSVGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsCSVGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCSVGraphicOriginGenerated } = await import('./cSVGraphicOrigin.gb');
    return await buildJsCSVGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
