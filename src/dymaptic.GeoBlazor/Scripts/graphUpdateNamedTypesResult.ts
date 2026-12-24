
export async function buildDotNetGraphUpdateNamedTypesResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphUpdateNamedTypesResultGenerated } = await import('./graphUpdateNamedTypesResult.gb');
    return await buildDotNetGraphUpdateNamedTypesResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphUpdateNamedTypesResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphUpdateNamedTypesResultGenerated } = await import('./graphUpdateNamedTypesResult.gb');
    return await buildJsGraphUpdateNamedTypesResultGenerated(dotNetObject, layerId, viewId);
}

