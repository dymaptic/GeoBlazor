
export async function buildDotNetGraphAddPropertyResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphAddPropertyResultGenerated } = await import('./graphAddPropertyResult.gb');
    return await buildDotNetGraphAddPropertyResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphAddPropertyResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphAddPropertyResultGenerated } = await import('./graphAddPropertyResult.gb');
    return await buildJsGraphAddPropertyResultGenerated(dotNetObject, layerId, viewId);
}

