
export async function buildDotNetCreateFeaturesWorkflowDataProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCreateFeaturesWorkflowDataPropertiesGenerated } =
        await import('./createFeaturesWorkflowDataProperties.gb');
    return await buildDotNetCreateFeaturesWorkflowDataPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsCreateFeaturesWorkflowDataProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCreateFeaturesWorkflowDataPropertiesGenerated } =
        await import('./createFeaturesWorkflowDataProperties.gb');
    return await buildJsCreateFeaturesWorkflowDataPropertiesGenerated(dotNetObject, layerId, viewId);
}
