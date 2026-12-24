
export async function buildDotNetIdentifyParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIdentifyParametersGenerated } = await import('./identifyParameters.gb');
    return await buildDotNetIdentifyParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsIdentifyParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIdentifyParametersGenerated } = await import('./identifyParameters.gb');
    return await buildJsIdentifyParametersGenerated(dotNetObject, layerId, viewId);
}
