
export async function buildDotNetSingleParameterValueRecordSet(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSingleParameterValueRecordSetGenerated } = await import('./singleParameterValueRecordSet.gb');
    return await buildDotNetSingleParameterValueRecordSetGenerated(jsObject, layerId, viewId);
}

export async function buildJsSingleParameterValueRecordSet(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSingleParameterValueRecordSetGenerated } = await import('./singleParameterValueRecordSet.gb');
    return await buildJsSingleParameterValueRecordSetGenerated(dotNetObject, layerId, viewId);
}
