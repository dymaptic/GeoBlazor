
export async function buildDotNetEditorViewModelStartSplitFeatureWorkflowOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorViewModelStartSplitFeatureWorkflowOptionsGenerated } =
        await import('./editorViewModelStartSplitFeatureWorkflowOptions.gb');
    return await buildDotNetEditorViewModelStartSplitFeatureWorkflowOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorViewModelStartSplitFeatureWorkflowOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorViewModelStartSplitFeatureWorkflowOptionsGenerated } =
        await import('./editorViewModelStartSplitFeatureWorkflowOptions.gb');
    return await buildJsEditorViewModelStartSplitFeatureWorkflowOptionsGenerated(dotNetObject, layerId, viewId);
}
