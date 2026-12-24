
export async function buildDotNetIViewHit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetIViewHitGenerated } = await import('./iViewHit.gb');
    return await buildDotNetIViewHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsIViewHit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsIViewHitGenerated } = await import('./iViewHit.gb');
    return await buildJsIViewHitGenerated(dotNetObject, layerId, viewId);
}
