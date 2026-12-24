
export async function buildDotNetCIMCharacterMarker(jsObject: any): Promise<any> {
    const { buildDotNetCIMCharacterMarkerGenerated } = await import('./cIMCharacterMarker.gb');
    return await buildDotNetCIMCharacterMarkerGenerated(jsObject);
}

export async function buildJsCIMCharacterMarker(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMCharacterMarkerGenerated } = await import('./cIMCharacterMarker.gb');
    return await buildJsCIMCharacterMarkerGenerated(dotNetObject, layerId, viewId);
}
