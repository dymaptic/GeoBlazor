
export async function buildDotNetAttributeBinsQuery(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAttributeBinsQueryGenerated } = await import('./attributeBinsQuery.gb');
    return await buildDotNetAttributeBinsQueryGenerated(jsObject, layerId, viewId);
}

export async function buildJsAttributeBinsQuery(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAttributeBinsQueryGenerated } = await import('./attributeBinsQuery.gb');
    return await buildJsAttributeBinsQueryGenerated(dotNetObject, layerId, viewId);
}
