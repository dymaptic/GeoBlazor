export async function buildDotNetCIMVectorMarker(jsObject: any): Promise<any> {
    const { buildDotNetCIMVectorMarkerGenerated } = await import('./cIMVectorMarker.gb');
    return await buildDotNetCIMVectorMarkerGenerated(jsObject);
}

export async function buildJsCIMVectorMarker(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMVectorMarkerGenerated } = await import('./cIMVectorMarker.gb');
    return await buildJsCIMVectorMarkerGenerated(dotNetObject, layerId, viewId);
}
