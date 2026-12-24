
export async function buildDotNetEditorProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorPropertiesGenerated } = await import('./editorProperties.gb');
    return await buildDotNetEditorPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorPropertiesGenerated } = await import('./editorProperties.gb');
    return await buildJsEditorPropertiesGenerated(dotNetObject, layerId, viewId);
}
