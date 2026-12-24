
export async function buildDotNetCatalogGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCatalogGraphicOriginGenerated } = await import('./catalogGraphicOrigin.gb');
    return await buildDotNetCatalogGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsCatalogGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCatalogGraphicOriginGenerated } = await import('./catalogGraphicOrigin.gb');
    return await buildJsCatalogGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
