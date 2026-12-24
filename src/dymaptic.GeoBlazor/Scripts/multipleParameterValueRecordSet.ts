
export async function buildDotNetMultipleParameterValueRecordSet(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipleParameterValueRecordSetGenerated } =
        await import('./multipleParameterValueRecordSet.gb');
    return await buildDotNetMultipleParameterValueRecordSetGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipleParameterValueRecordSet(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipleParameterValueRecordSetGenerated } = await import('./multipleParameterValueRecordSet.gb');
    return await buildJsMultipleParameterValueRecordSetGenerated(dotNetObject, layerId, viewId);
}
