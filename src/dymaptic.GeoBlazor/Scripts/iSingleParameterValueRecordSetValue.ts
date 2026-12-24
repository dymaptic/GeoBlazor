
export async function buildDotNetISingleParameterValueRecordSetValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISingleParameterValueRecordSetValueGenerated } =
        await import('./iSingleParameterValueRecordSetValue.gb');
    return await buildDotNetISingleParameterValueRecordSetValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsISingleParameterValueRecordSetValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISingleParameterValueRecordSetValueGenerated } =
        await import('./iSingleParameterValueRecordSetValue.gb');
    return await buildJsISingleParameterValueRecordSetValueGenerated(dotNetObject, layerId, viewId);
}
