
export async function buildDotNetUpdateWorkflowDataProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateWorkflowDataPropertiesGenerated } = await import('./updateWorkflowDataProperties.gb');
    return await buildDotNetUpdateWorkflowDataPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsUpdateWorkflowDataProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateWorkflowDataPropertiesGenerated } = await import('./updateWorkflowDataProperties.gb');
    return await buildJsUpdateWorkflowDataPropertiesGenerated(dotNetObject, layerId, viewId);
}
