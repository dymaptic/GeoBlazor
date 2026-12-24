
export async function buildDotNetLinkChartGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartGraphicOriginGenerated } = await import('./linkChartGraphicOrigin.gb');
    return await buildDotNetLinkChartGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartGraphicOriginGenerated } = await import('./linkChartGraphicOrigin.gb');
    return await buildJsLinkChartGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
