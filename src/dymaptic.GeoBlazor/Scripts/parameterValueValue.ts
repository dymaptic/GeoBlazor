
export async function buildDotNetParameterValueValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetParameterValueValueGenerated } = await import('./parameterValueValue.gb');
    return await buildDotNetParameterValueValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsParameterValueValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsParameterValueValueGenerated } = await import('./parameterValueValue.gb');
    return await buildJsParameterValueValueGenerated(dotNetObject, layerId, viewId);
}
