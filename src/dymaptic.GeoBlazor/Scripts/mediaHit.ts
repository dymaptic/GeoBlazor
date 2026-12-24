
export async function buildDotNetMediaHit(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetMediaHitGenerated } = await import('./mediaHit.gb');
    return await buildDotNetMediaHitGenerated(jsObject, layerId, viewId);
}

export async function buildJsMediaHit(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsMediaHitGenerated } = await import('./mediaHit.gb');
    return await buildJsMediaHitGenerated(dotNetObject, layerId, viewId);
}
