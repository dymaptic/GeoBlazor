
export async function buildDotNetLinkChartBasemapView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartBasemapViewGenerated } = await import('./linkChartBasemapView.gb');
    return await buildDotNetLinkChartBasemapViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartBasemapView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartBasemapViewGenerated } = await import('./linkChartBasemapView.gb');
    return await buildJsLinkChartBasemapViewGenerated(dotNetObject, layerId, viewId);
}
