
export async function buildDotNetISelectionSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISelectionSourceGenerated } = await import('./iSelectionSource.gb');
    return await buildDotNetISelectionSourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsISelectionSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISelectionSourceGenerated } = await import('./iSelectionSource.gb');
    return await buildJsISelectionSourceGenerated(dotNetObject, layerId, viewId);
}
