
export async function buildDotNetMergeFeaturesWorkflowData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMergeFeaturesWorkflowDataGenerated } = await import('./mergeFeaturesWorkflowData.gb');
    return await buildDotNetMergeFeaturesWorkflowDataGenerated(jsObject, layerId, viewId);
}

export async function buildJsMergeFeaturesWorkflowData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMergeFeaturesWorkflowDataGenerated } = await import('./mergeFeaturesWorkflowData.gb');
    return await buildJsMergeFeaturesWorkflowDataGenerated(dotNetObject, layerId, viewId);
}
