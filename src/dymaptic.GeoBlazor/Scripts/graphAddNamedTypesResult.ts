export async function buildDotNetGraphAddNamedTypesResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphAddNamedTypesResultGenerated } = await import('./graphAddNamedTypesResult.gb');
    return await buildDotNetGraphAddNamedTypesResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsGraphAddNamedTypesResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphAddNamedTypesResultGenerated } = await import('./graphAddNamedTypesResult.gb');
    return await buildJsGraphAddNamedTypesResultGenerated(dotNetObject, layerId, viewId);
}
