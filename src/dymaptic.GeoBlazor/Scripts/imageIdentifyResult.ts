
export async function buildDotNetImageIdentifyResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetImageIdentifyResultGenerated } = await import('./imageIdentifyResult.gb');
    return await buildDotNetImageIdentifyResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsImageIdentifyResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsImageIdentifyResultGenerated } = await import('./imageIdentifyResult.gb');
    return await buildJsImageIdentifyResultGenerated(dotNetObject, layerId, viewId);
}
