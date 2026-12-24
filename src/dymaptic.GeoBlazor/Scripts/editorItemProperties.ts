
export async function buildDotNetEditorItemProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorItemPropertiesGenerated } = await import('./editorItemProperties.gb');
    return await buildDotNetEditorItemPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorItemProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorItemPropertiesGenerated } = await import('./editorItemProperties.gb');
    return await buildJsEditorItemPropertiesGenerated(dotNetObject, layerId, viewId);
}
