
export async function buildDotNetAddItemParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAddItemParametersGenerated } = await import('./addItemParameters.gb');
    return await buildDotNetAddItemParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsAddItemParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAddItemParametersGenerated } = await import('./addItemParameters.gb');
    return await buildJsAddItemParametersGenerated(dotNetObject, layerId, viewId);
}
