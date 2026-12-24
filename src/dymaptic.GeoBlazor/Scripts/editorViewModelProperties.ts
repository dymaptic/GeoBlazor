
export async function buildDotNetEditorViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorViewModelPropertiesGenerated } = await import('./editorViewModelProperties.gb');
    return await buildDotNetEditorViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorViewModelPropertiesGenerated } = await import('./editorViewModelProperties.gb');
    return await buildJsEditorViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
