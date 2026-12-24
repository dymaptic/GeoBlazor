
export async function buildJsUpdateWorkflowData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateWorkflowDataGenerated } = await import('./updateWorkflowData.gb');
    return await buildJsUpdateWorkflowDataGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUpdateWorkflowData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateWorkflowDataGenerated } = await import('./updateWorkflowData.gb');
    return await buildDotNetUpdateWorkflowDataGenerated(jsObject, layerId, viewId);
}
