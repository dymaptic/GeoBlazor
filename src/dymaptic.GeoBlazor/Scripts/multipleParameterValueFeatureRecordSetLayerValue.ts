
export async function buildDotNetMultipleParameterValueFeatureRecordSetLayerValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipleParameterValueFeatureRecordSetLayerValueGenerated } =
        await import('./multipleParameterValueFeatureRecordSetLayerValue.gb');
    return await buildDotNetMultipleParameterValueFeatureRecordSetLayerValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipleParameterValueFeatureRecordSetLayerValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipleParameterValueFeatureRecordSetLayerValueGenerated } =
        await import('./multipleParameterValueFeatureRecordSetLayerValue.gb');
    return await buildJsMultipleParameterValueFeatureRecordSetLayerValueGenerated(dotNetObject, layerId, viewId);
}
