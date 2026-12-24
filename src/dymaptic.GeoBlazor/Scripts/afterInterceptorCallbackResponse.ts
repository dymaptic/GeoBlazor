
export async function buildDotNetAfterInterceptorCallbackResponse(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAfterInterceptorCallbackResponseGenerated } =
        await import('./afterInterceptorCallbackResponse.gb');
    return await buildDotNetAfterInterceptorCallbackResponseGenerated(jsObject, layerId, viewId);
}

export async function buildJsAfterInterceptorCallbackResponse(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAfterInterceptorCallbackResponseGenerated } = await import('./afterInterceptorCallbackResponse.gb');
    return await buildJsAfterInterceptorCallbackResponseGenerated(dotNetObject, layerId, viewId);
}
