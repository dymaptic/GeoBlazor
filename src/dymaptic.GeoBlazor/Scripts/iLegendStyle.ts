
export async function buildDotNetILegendStyle(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetILegendStyleGenerated } = await import('./iLegendStyle.gb');
    return await buildDotNetILegendStyleGenerated(jsObject, layerId, viewId);
}

export async function buildJsILegendStyle(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILegendStyleGenerated } = await import('./iLegendStyle.gb');
    return await buildJsILegendStyleGenerated(dotNetObject, layerId, viewId);
}
