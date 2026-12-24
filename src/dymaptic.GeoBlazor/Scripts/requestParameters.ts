
export async function buildDotNetRequestParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRequestParametersGenerated } = await import('./requestParameters.gb');
    return await buildDotNetRequestParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRequestParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestParametersGenerated } = await import('./requestParameters.gb');
    return await buildJsRequestParametersGenerated(dotNetObject, layerId, viewId);
}
