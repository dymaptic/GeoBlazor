
export async function buildDotNetGraphDataModelOperationResultProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDataModelOperationResultPropertiesGenerated } =
        await import('./graphDataModelOperationResultProperties.gb');
    return await buildDotNetGraphDataModelOperationResultPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphDataModelOperationResultProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDataModelOperationResultPropertiesGenerated } =
        await import('./graphDataModelOperationResultProperties.gb');
    return await buildJsGraphDataModelOperationResultPropertiesGenerated(dotNetObject, layerId, viewId);
}
