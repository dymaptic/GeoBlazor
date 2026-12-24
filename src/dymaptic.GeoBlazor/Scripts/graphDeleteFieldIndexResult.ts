
export async function buildDotNetGraphDeleteFieldIndexResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDeleteFieldIndexResultGenerated } = await import('./graphDeleteFieldIndexResult.gb');
    return await buildDotNetGraphDeleteFieldIndexResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphDeleteFieldIndexResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDeleteFieldIndexResultGenerated } = await import('./graphDeleteFieldIndexResult.gb');
    return await buildJsGraphDeleteFieldIndexResultGenerated(dotNetObject, layerId, viewId);
}

