export async function buildDotNetSupportedRasterRendererInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSupportedRasterRendererInfoGenerated } = await import('./supportedRasterRendererInfo.gb');
    return await buildDotNetSupportedRasterRendererInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsSupportedRasterRendererInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSupportedRasterRendererInfoGenerated } = await import('./supportedRasterRendererInfo.gb');
    return await buildJsSupportedRasterRendererInfoGenerated(dotNetObject, layerId, viewId);
}
