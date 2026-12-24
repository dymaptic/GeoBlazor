
export async function buildDotNetIRestParameterValue(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIRestParameterValueGenerated } = await import('./iRestParameterValue.gb');
    return await buildDotNetIRestParameterValueGenerated(jsObject, layerId, viewId);
}

export async function buildJsIRestParameterValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIRestParameterValueGenerated } = await import('./iRestParameterValue.gb');
    return await buildJsIRestParameterValueGenerated(dotNetObject, layerId, viewId);
}
