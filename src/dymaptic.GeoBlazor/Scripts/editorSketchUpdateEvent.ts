
export async function buildDotNetEditorSketchUpdateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorSketchUpdateEventGenerated } = await import('./editorSketchUpdateEvent.gb');
    return await buildDotNetEditorSketchUpdateEventGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorSketchUpdateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorSketchUpdateEventGenerated } = await import('./editorSketchUpdateEvent.gb');
    return await buildJsEditorSketchUpdateEventGenerated(dotNetObject, layerId, viewId);
}
