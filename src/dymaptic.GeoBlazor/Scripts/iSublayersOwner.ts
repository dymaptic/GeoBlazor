
export async function buildDotNetISublayersOwner(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISublayersOwnerGenerated } = await import('./iSublayersOwner.gb');
    return await buildDotNetISublayersOwnerGenerated(jsObject, layerId, viewId);
}

export async function buildJsISublayersOwner(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISublayersOwnerGenerated } = await import('./iSublayersOwner.gb');
    return await buildJsISublayersOwnerGenerated(dotNetObject, layerId, viewId);
}
