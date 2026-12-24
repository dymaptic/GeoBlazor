
export async function buildDotNetEditorEditingCapabilities(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorEditingCapabilitiesGenerated } = await import('./editorEditingCapabilities.gb');
    return await buildDotNetEditorEditingCapabilitiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorEditingCapabilities(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorEditingCapabilitiesGenerated } = await import('./editorEditingCapabilities.gb');
    return await buildJsEditorEditingCapabilitiesGenerated(dotNetObject, layerId, viewId);
}
