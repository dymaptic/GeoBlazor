
export async function buildDotNetParameterValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParameterValueGenerated } = await import('./parameterValue.gb');
    return await buildDotNetParameterValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsParameterValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParameterValueGenerated } = await import('./parameterValue.gb');
    return await buildJsParameterValueGenerated(dotNetObject, layerId, viewId);
}
