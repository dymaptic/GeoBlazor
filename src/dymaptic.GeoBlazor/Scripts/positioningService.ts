export async function buildJsPositioningService(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPositioningServiceGenerated } = await import('./positioningService.gb');
    return await buildJsPositioningServiceGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetPositioningService(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPositioningServiceGenerated } = await import('./positioningService.gb');
    return await buildDotNetPositioningServiceGenerated(jsObject, layerId, viewId);
}
