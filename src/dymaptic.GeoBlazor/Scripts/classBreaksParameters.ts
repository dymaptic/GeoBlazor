
export async function buildDotNetClassBreaksParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClassBreaksParametersGenerated } = await import('./classBreaksParameters.gb');
    return await buildDotNetClassBreaksParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsClassBreaksParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClassBreaksParametersGenerated } = await import('./classBreaksParameters.gb');
    return await buildJsClassBreaksParametersGenerated(dotNetObject, layerId, viewId);
}
