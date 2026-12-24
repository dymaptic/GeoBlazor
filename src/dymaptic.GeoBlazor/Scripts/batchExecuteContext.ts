export async function buildDotNetBatchExecuteContext(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetBatchExecuteContextGenerated } = await import('./batchExecuteContext.gb');
    return await buildDotNetBatchExecuteContextGenerated(jsObject, layerId, viewId);
}

export async function buildJsBatchExecuteContext(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsBatchExecuteContextGenerated } = await import('./batchExecuteContext.gb');
    return await buildJsBatchExecuteContextGenerated(dotNetObject, layerId, viewId);
}
