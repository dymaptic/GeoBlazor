
export async function buildDotNetHeatmapGetSchemesByNameParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetHeatmapGetSchemesByNameParametersGenerated } =
        await import('./heatmapGetSchemesByNameParameters.gb');
    return await buildDotNetHeatmapGetSchemesByNameParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsHeatmapGetSchemesByNameParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHeatmapGetSchemesByNameParametersGenerated } =
        await import('./heatmapGetSchemesByNameParameters.gb');
    return await buildJsHeatmapGetSchemesByNameParametersGenerated(dotNetObject, layerId, viewId);
}
