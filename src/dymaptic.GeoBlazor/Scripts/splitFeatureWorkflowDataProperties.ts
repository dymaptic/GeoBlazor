
export async function buildDotNetSplitFeatureWorkflowDataProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSplitFeatureWorkflowDataPropertiesGenerated } =
        await import('./splitFeatureWorkflowDataProperties.gb');
    return await buildDotNetSplitFeatureWorkflowDataPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSplitFeatureWorkflowDataProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSplitFeatureWorkflowDataPropertiesGenerated } =
        await import('./splitFeatureWorkflowDataProperties.gb');
    return await buildJsSplitFeatureWorkflowDataPropertiesGenerated(dotNetObject, layerId, viewId);
}
