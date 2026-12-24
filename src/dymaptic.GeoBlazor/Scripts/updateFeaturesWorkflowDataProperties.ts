
export async function buildDotNetUpdateFeaturesWorkflowDataProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateFeaturesWorkflowDataPropertiesGenerated } =
        await import('./updateFeaturesWorkflowDataProperties.gb');
    return await buildDotNetUpdateFeaturesWorkflowDataPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsUpdateFeaturesWorkflowDataProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateFeaturesWorkflowDataPropertiesGenerated } =
        await import('./updateFeaturesWorkflowDataProperties.gb');
    return await buildJsUpdateFeaturesWorkflowDataPropertiesGenerated(dotNetObject, layerId, viewId);
}
