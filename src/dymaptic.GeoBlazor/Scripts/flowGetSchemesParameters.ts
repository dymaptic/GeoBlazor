
export async function buildDotNetFlowGetSchemesParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFlowGetSchemesParametersGenerated } = await import('./flowGetSchemesParameters.gb');
    return await buildDotNetFlowGetSchemesParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsFlowGetSchemesParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFlowGetSchemesParametersGenerated } = await import('./flowGetSchemesParameters.gb');
    return await buildJsFlowGetSchemesParametersGenerated(dotNetObject, layerId, viewId);
}
