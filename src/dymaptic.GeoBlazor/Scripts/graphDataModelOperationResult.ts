export async function buildDotNetGraphDataModelOperationResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDataModelOperationResultGenerated } = await import('./graphDataModelOperationResult.gb');
    return await buildDotNetGraphDataModelOperationResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphDataModelOperationResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDataModelOperationResultGenerated } = await import('./graphDataModelOperationResult.gb');
    return await buildJsGraphDataModelOperationResultGenerated(dotNetObject, layerId, viewId);
}
