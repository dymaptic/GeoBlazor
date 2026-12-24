
export async function buildDotNetTraceResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTraceResultGenerated } = await import('./traceResult.gb');
    return await buildDotNetTraceResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsTraceResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTraceResultGenerated } = await import('./traceResult.gb');
    return await buildJsTraceResultGenerated(dotNetObject, layerId, viewId);
}
