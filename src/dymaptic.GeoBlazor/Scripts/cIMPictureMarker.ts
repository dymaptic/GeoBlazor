export async function buildDotNetCIMPictureMarker(jsObject: any): Promise<any> {
    const { buildDotNetCIMPictureMarkerGenerated } = await import('./cIMPictureMarker.gb');
    return await buildDotNetCIMPictureMarkerGenerated(jsObject);
}

export async function buildJsCIMPictureMarker(dotNetObject: any): Promise<any> {
    const { buildJsCIMPictureMarkerGenerated } = await import('./cIMPictureMarker.gb');
    return await buildJsCIMPictureMarkerGenerated(dotNetObject);
}
