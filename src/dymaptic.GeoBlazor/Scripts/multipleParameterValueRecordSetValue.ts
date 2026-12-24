
export async function buildDotNetMultipleParameterValueRecordSetValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipleParameterValueRecordSetValueGenerated } =
        await import('./multipleParameterValueRecordSetValue.gb');
    return await buildDotNetMultipleParameterValueRecordSetValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipleParameterValueRecordSetValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipleParameterValueRecordSetValueGenerated } =
        await import('./multipleParameterValueRecordSetValue.gb');
    return await buildJsMultipleParameterValueRecordSetValueGenerated(dotNetObject, layerId, viewId);
}
