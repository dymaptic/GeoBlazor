
export async function buildDotNetCircuitTraceResultProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCircuitTraceResultPropertiesGenerated } = await import('./circuitTraceResultProperties.gb');
    return await buildDotNetCircuitTraceResultPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsCircuitTraceResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCircuitTraceResultPropertiesGenerated } = await import('./circuitTraceResultProperties.gb');
    return await buildJsCircuitTraceResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
