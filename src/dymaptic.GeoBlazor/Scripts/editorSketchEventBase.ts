
export async function buildDotNetEditorSketchEventBase(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorSketchEventBaseGenerated } = await import('./editorSketchEventBase.gb');
    return await buildDotNetEditorSketchEventBaseGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorSketchEventBase(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorSketchEventBaseGenerated } = await import('./editorSketchEventBase.gb');
    return await buildJsEditorSketchEventBaseGenerated(dotNetObject, layerId, viewId);
}
