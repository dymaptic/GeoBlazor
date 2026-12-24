
export async function buildDotNetRequestErrorDetails(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRequestErrorDetailsGenerated } = await import('./requestErrorDetails.gb');
    return await buildDotNetRequestErrorDetailsGenerated(jsObject, layerId, viewId);
}

export async function buildJsRequestErrorDetails(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestErrorDetailsGenerated } = await import('./requestErrorDetails.gb');
    return await buildJsRequestErrorDetailsGenerated(dotNetObject, layerId, viewId);
}
