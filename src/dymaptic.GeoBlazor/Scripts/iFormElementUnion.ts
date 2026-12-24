
export async function buildDotNetIFormElementUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIFormElementUnionGenerated } = await import('./iFormElementUnion.gb');
    return await buildDotNetIFormElementUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIFormElementUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIFormElementUnionGenerated } = await import('./iFormElementUnion.gb');
    return await buildJsIFormElementUnionGenerated(dotNetObject, layerId, viewId);
}
