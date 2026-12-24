
export async function buildDotNetMergeFeaturesWorkflowDataProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMergeFeaturesWorkflowDataPropertiesGenerated } =
        await import('./mergeFeaturesWorkflowDataProperties.gb');
    return await buildDotNetMergeFeaturesWorkflowDataPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsMergeFeaturesWorkflowDataProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMergeFeaturesWorkflowDataPropertiesGenerated } =
        await import('./mergeFeaturesWorkflowDataProperties.gb');
    return await buildJsMergeFeaturesWorkflowDataPropertiesGenerated(dotNetObject, layerId, viewId);
}
