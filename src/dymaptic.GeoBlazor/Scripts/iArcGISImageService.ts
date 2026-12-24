
export async function buildDotNetIArcGISImageService(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIArcGISImageServiceGenerated } = await import('./iArcGISImageService.gb');
    return await buildDotNetIArcGISImageServiceGenerated(jsObject, layerId, viewId);
}

export async function buildJsIArcGISImageService(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIArcGISImageServiceGenerated } = await import('./iArcGISImageService.gb');
    return await buildJsIArcGISImageServiceGenerated(dotNetObject, layerId, viewId);
}
