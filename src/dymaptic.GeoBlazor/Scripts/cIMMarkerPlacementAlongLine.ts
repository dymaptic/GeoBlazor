export async function buildDotNetCIMMarkerPlacementAlongLine(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerPlacementAlongLineGenerated } = await import('./cIMMarkerPlacementAlongLine.gb');
    return await buildDotNetCIMMarkerPlacementAlongLineGenerated(jsObject);
}

export async function buildJsCIMMarkerPlacementAlongLine(dotNetObject: any): Promise<any> {
    const { buildJsCIMMarkerPlacementAlongLineGenerated } = await import('./cIMMarkerPlacementAlongLine.gb');
    return await buildJsCIMMarkerPlacementAlongLineGenerated(dotNetObject);
}
