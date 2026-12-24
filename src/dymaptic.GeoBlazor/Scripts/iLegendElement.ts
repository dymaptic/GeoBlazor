
export async function buildDotNetILegendElement(jsObject: any): Promise<any> {
    const { buildDotNetILegendElementGenerated } = await import('./iLegendElement.gb');
    return await buildDotNetILegendElementGenerated(jsObject);
}

export async function buildJsILegendElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsILegendElementGenerated } = await import('./iLegendElement.gb');
    return await buildJsILegendElementGenerated(dotNetObject, layerId, viewId);
}
