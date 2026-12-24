export async function buildJsGroupElement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupElementGenerated } = await import('./groupElement.gb');
    return await buildJsGroupElementGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetGroupElement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupElementGenerated } = await import('./groupElement.gb');
    return await buildDotNetGroupElementGenerated(jsObject, layerId, viewId);
}
