
export async function buildDotNetPrintParametersProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintParametersPropertiesGenerated } = await import('./printParametersProperties.gb');
    return await buildDotNetPrintParametersPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsPrintParametersProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintParametersPropertiesGenerated } = await import('./printParametersProperties.gb');
    return await buildJsPrintParametersPropertiesGenerated(dotNetObject, layerId, viewId);
}
