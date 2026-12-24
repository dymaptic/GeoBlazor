export async function buildDotNetTraceResultExtend(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTraceResultExtendGenerated } = await import('./traceResultExtend.gb');
    return await buildDotNetTraceResultExtendGenerated(jsObject, layerId, viewId);
}

export async function buildJsTraceResultExtend(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTraceResultExtendGenerated } = await import('./traceResultExtend.gb');
    return await buildJsTraceResultExtendGenerated(dotNetObject, layerId, viewId);
}
