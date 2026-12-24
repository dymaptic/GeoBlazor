
export async function buildDotNetIEditorLayerUnion(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIEditorLayerUnionGenerated } = await import('./iEditorLayerUnion.gb');
    return await buildDotNetIEditorLayerUnionGenerated(jsObject, layerId, viewId);
}

export async function buildJsIEditorLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIEditorLayerUnionGenerated } = await import('./iEditorLayerUnion.gb');
    return await buildJsIEditorLayerUnionGenerated(dotNetObject, layerId, viewId);
}
