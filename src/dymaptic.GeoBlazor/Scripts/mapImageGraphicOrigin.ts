
export async function buildDotNetMapImageGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMapImageGraphicOriginGenerated } = await import('./mapImageGraphicOrigin.gb');
    return await buildDotNetMapImageGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsMapImageGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMapImageGraphicOriginGenerated } = await import('./mapImageGraphicOrigin.gb');
    return await buildJsMapImageGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
