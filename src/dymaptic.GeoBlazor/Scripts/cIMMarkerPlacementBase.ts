export async function buildDotNetCIMMarkerPlacementBase(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerPlacementBaseGenerated } = await import('./cIMMarkerPlacementBase.gb');
    return await buildDotNetCIMMarkerPlacementBaseGenerated(jsObject);
}

export async function buildJsCIMMarkerPlacementBase(dotNetObject: any): Promise<any> {
    const { buildJsCIMMarkerPlacementBaseGenerated } = await import('./cIMMarkerPlacementBase.gb');
    return await buildJsCIMMarkerPlacementBaseGenerated(dotNetObject);
}
