
export async function buildDotNetGraphAddFieldIndexResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphAddFieldIndexResultGenerated } = await import('./graphAddFieldIndexResult.gb');
    return await buildDotNetGraphAddFieldIndexResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphAddFieldIndexResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphAddFieldIndexResultGenerated } = await import('./graphAddFieldIndexResult.gb');
    return await buildJsGraphAddFieldIndexResultGenerated(dotNetObject, layerId, viewId);
}

