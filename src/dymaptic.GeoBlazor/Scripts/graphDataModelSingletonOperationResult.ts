
export async function buildDotNetGraphDataModelSingletonOperationResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDataModelSingletonOperationResultGenerated } =
        await import('./graphDataModelSingletonOperationResult.gb');
    return await buildDotNetGraphDataModelSingletonOperationResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphDataModelSingletonOperationResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDataModelSingletonOperationResultGenerated } =
        await import('./graphDataModelSingletonOperationResult.gb');
    return await buildJsGraphDataModelSingletonOperationResultGenerated(dotNetObject, layerId, viewId);
}
