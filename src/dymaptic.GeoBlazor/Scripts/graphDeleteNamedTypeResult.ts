
export async function buildDotNetGraphDeleteNamedTypeResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphDeleteNamedTypeResultGenerated } = await import('./graphDeleteNamedTypeResult.gb');
    return await buildDotNetGraphDeleteNamedTypeResultGenerated(jsObject, layerId, viewId);
}


export async function buildJsGraphDeleteNamedTypeResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphDeleteNamedTypeResultGenerated } = await import('./graphDeleteNamedTypeResult.gb');
    return await buildJsGraphDeleteNamedTypeResultGenerated(dotNetObject, layerId, viewId);
}

