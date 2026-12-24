export async function buildDotNetCIMMarkerStrokePlacement(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerStrokePlacementGenerated } = await import('./cIMMarkerStrokePlacement.gb');
    return await buildDotNetCIMMarkerStrokePlacementGenerated(jsObject);
}

export async function buildJsCIMMarkerStrokePlacement(dotNetObject: any): Promise<any> {
    const { buildJsCIMMarkerStrokePlacementGenerated } = await import('./cIMMarkerStrokePlacement.gb');
    return await buildJsCIMMarkerStrokePlacementGenerated(dotNetObject);
}
