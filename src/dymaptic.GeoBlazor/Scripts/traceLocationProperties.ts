
export async function buildDotNetTraceLocationProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTraceLocationPropertiesGenerated } = await import('./traceLocationProperties.gb');
    return await buildDotNetTraceLocationPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsTraceLocationProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTraceLocationPropertiesGenerated } = await import('./traceLocationProperties.gb');
    return await buildJsTraceLocationPropertiesGenerated(dotNetObject, layerId, viewId);
}
