
export async function buildDotNetCircuitTraceResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitTraceResultGenerated } = await import('./circuitTraceResult.gb');
    return await buildDotNetCircuitTraceResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitTraceResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitTraceResultGenerated } = await import('./circuitTraceResult.gb');
    return await buildJsCircuitTraceResultGenerated(dotNetObject, layerId, viewId);
}
