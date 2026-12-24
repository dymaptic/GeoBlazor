
export async function buildDotNetRasterHit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetRasterHitGenerated } = await import('./rasterHit.gb');
    return await buildDotNetRasterHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsRasterHit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsRasterHitGenerated } = await import('./rasterHit.gb');
    return await buildJsRasterHitGenerated(dotNetObject, layerId, viewId);
}
