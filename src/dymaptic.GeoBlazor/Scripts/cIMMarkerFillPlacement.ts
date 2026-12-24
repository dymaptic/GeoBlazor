export async function buildDotNetCIMMarkerFillPlacement(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerFillPlacementGenerated } = await import('./cIMMarkerFillPlacement.gb');
    return await buildDotNetCIMMarkerFillPlacementGenerated(jsObject);
}

export async function buildJsCIMMarkerFillPlacement(dotNetObject: any): Promise<any> {
    const { buildJsCIMMarkerFillPlacementGenerated } = await import('./cIMMarkerFillPlacement.gb');
    return await buildJsCIMMarkerFillPlacementGenerated(dotNetObject);
}
