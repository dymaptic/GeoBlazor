
export async function buildDotNetWorkflow(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetWorkflowGenerated } = await import('./workflow.gb');
    return await buildDotNetWorkflowGenerated(jsObject, layerId, viewId);
}

export async function buildJsWorkflow(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsWorkflowGenerated } = await import('./workflow.gb');
    return await buildJsWorkflowGenerated(dotNetObject, layerId, viewId);
}
