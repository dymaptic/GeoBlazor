
export async function buildDotNetLegendProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLegendPropertiesGenerated } = await import('./legendProperties.gb');
    return await buildDotNetLegendPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLegendProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLegendPropertiesGenerated } = await import('./legendProperties.gb');
    return await buildJsLegendPropertiesGenerated(dotNetObject, layerId, viewId);
}
