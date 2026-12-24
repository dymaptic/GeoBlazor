
export async function buildDotNetLegendLayerInfos(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLegendLayerInfosGenerated } = await import('./legendLayerInfos.gb');
    return await buildDotNetLegendLayerInfosGenerated(jsObject, layerId, viewId);
}

export async function buildJsLegendLayerInfos(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLegendLayerInfosGenerated } = await import('./legendLayerInfos.gb');
    return await buildJsLegendLayerInfosGenerated(dotNetObject, layerId, viewId);
}
