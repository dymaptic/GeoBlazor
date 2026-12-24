
export async function buildDotNetPortalUserQueryFavorite(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPortalUserQueryFavoriteGenerated } = await import('./portalUserQueryFavorite.gb');
    return await buildDotNetPortalUserQueryFavoriteGenerated(jsObject, layerId, viewId);
}

export async function buildJsPortalUserQueryFavorite(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPortalUserQueryFavoriteGenerated } = await import('./portalUserQueryFavorite.gb');
    return await buildJsPortalUserQueryFavoriteGenerated(dotNetObject, layerId, viewId);
}
