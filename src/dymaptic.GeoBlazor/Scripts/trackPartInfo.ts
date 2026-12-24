export async function buildJsTrackPartInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTrackPartInfoGenerated } = await import('./trackPartInfo.gb');
    return await buildJsTrackPartInfoGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetTrackPartInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTrackPartInfoGenerated } = await import('./trackPartInfo.gb');
    return await buildDotNetTrackPartInfoGenerated(jsObject, layerId, viewId);
}
