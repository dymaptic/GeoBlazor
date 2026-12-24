
export async function buildDotNetCIMMarker(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerGenerated } = await import('./cIMMarker.gb');
    return await buildDotNetCIMMarkerGenerated(jsObject);
}

export async function buildJsCIMMarker(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsCIMMarkerGenerated } = await import('./cIMMarker.gb');
    return await buildJsCIMMarkerGenerated(dotNetObject, layerId, viewId);
}
