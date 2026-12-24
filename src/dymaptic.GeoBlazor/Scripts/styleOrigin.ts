
export async function buildDotNetStyleOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetStyleOriginGenerated } = await import('./styleOrigin.gb');
    return await buildDotNetStyleOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsStyleOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsStyleOriginGenerated } = await import('./styleOrigin.gb');
    return await buildJsStyleOriginGenerated(dotNetObject, layerId, viewId);
}
