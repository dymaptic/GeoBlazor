
export async function buildDotNetPrintParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPrintParametersGenerated } = await import('./printParameters.gb');
    return await buildDotNetPrintParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsPrintParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintParametersGenerated } = await import('./printParameters.gb');
    return await buildJsPrintParametersGenerated(dotNetObject, layerId, viewId);
}
