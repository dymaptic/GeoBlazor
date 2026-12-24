
export async function buildDotNetEditorFormViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorFormViewModelGenerated } = await import('./editorFormViewModel.gb');
    return await buildDotNetEditorFormViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorFormViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorFormViewModelGenerated } = await import('./editorFormViewModel.gb');
    return await buildJsEditorFormViewModelGenerated(dotNetObject, layerId, viewId);
}
