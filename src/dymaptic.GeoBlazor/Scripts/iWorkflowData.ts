
export async function buildDotNetIWorkflowData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIWorkflowDataGenerated } = await import('./iWorkflowData.gb');
    return await buildDotNetIWorkflowDataGenerated(jsObject, layerId, viewId);
}

export async function buildJsIWorkflowData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIWorkflowDataGenerated } = await import('./iWorkflowData.gb');
    return await buildJsIWorkflowDataGenerated(dotNetObject, layerId, viewId);
}
