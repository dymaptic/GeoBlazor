
export async function buildDotNetEditorEditingCapabilitiesProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditorEditingCapabilitiesPropertiesGenerated } =
        await import('./editorEditingCapabilitiesProperties.gb');
    return await buildDotNetEditorEditingCapabilitiesPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditorEditingCapabilitiesProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditorEditingCapabilitiesPropertiesGenerated } =
        await import('./editorEditingCapabilitiesProperties.gb');
    return await buildJsEditorEditingCapabilitiesPropertiesGenerated(dotNetObject, layerId, viewId);
}
