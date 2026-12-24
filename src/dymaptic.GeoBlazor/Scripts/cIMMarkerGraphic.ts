export async function buildDotNetCIMMarkerGraphic(jsObject: any): Promise<any> {
    const { buildDotNetCIMMarkerGraphicGenerated } = await import('./cIMMarkerGraphic.gb');
    return await buildDotNetCIMMarkerGraphicGenerated(jsObject);
}

export async function buildJsCIMMarkerGraphic(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCIMMarkerGraphicGenerated } = await import('./cIMMarkerGraphic.gb');
    return await buildJsCIMMarkerGraphicGenerated(dotNetObject, layerId, viewId);
}
