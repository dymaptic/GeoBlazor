
export async function buildDotNetIStopValue(jsObject: any): Promise<any> {
    const { buildDotNetIStopValueGenerated } = await import('./iStopValue.gb');
    return await buildDotNetIStopValueGenerated(jsObject);
}

export async function buildJsIStopValue(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIStopValueGenerated } = await import('./iStopValue.gb');
    return await buildJsIStopValueGenerated(dotNetObject, layerId, viewId);
}
