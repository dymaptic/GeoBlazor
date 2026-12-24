
export async function buildDotNetGraphDataModelSingletonOperationResultProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDataModelSingletonOperationResultPropertiesGenerated } =
        await import('./graphDataModelSingletonOperationResultProperties.gb');
    return await buildDotNetGraphDataModelSingletonOperationResultPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphDataModelSingletonOperationResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDataModelSingletonOperationResultPropertiesGenerated } =
        await import('./graphDataModelSingletonOperationResultProperties.gb');
    return await buildJsGraphDataModelSingletonOperationResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
