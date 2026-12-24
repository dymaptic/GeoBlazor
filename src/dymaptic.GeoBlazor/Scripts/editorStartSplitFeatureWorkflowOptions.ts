
export async function buildDotNetEditorStartSplitFeatureWorkflowOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorStartSplitFeatureWorkflowOptionsGenerated } =
        await import('./editorStartSplitFeatureWorkflowOptions.gb');
    return await buildDotNetEditorStartSplitFeatureWorkflowOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorStartSplitFeatureWorkflowOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorStartSplitFeatureWorkflowOptionsGenerated } =
        await import('./editorStartSplitFeatureWorkflowOptions.gb');
    return await buildJsEditorStartSplitFeatureWorkflowOptionsGenerated(dotNetObject, layerId, viewId);
}
