
export async function buildDotNetRequestResponse(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRequestResponseGenerated } = await import('./requestResponse.gb');
    return await buildDotNetRequestResponseGenerated(jsObject, layerId, viewId);
}

export async function buildJsRequestResponse(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRequestResponseGenerated } = await import('./requestResponse.gb');
    return await buildJsRequestResponseGenerated(dotNetObject, layerId, viewId);
}
