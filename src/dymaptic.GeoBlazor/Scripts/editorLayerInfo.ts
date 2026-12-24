
export async function buildJsEditorLayerInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorLayerInfoGenerated } = await import('./editorLayerInfo.gb');
    return await buildJsEditorLayerInfoGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetEditorLayerInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorLayerInfoGenerated } = await import('./editorLayerInfo.gb');
    return await buildDotNetEditorLayerInfoGenerated(jsObject, layerId, viewId);
}
