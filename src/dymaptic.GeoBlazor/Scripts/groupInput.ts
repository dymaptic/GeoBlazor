
export async function buildDotNetGroupInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupInputGenerated } = await import('./groupInput.gb');
    return await buildDotNetGroupInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupInputGenerated } = await import('./groupInput.gb');
    return await buildJsGroupInputGenerated(dotNetObject, layerId, viewId);
}
