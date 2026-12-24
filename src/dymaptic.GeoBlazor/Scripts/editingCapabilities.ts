
export async function buildDotNetEditingCapabilities(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditingCapabilitiesGenerated } = await import('./editingCapabilities.gb');
    return await buildDotNetEditingCapabilitiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditingCapabilities(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditingCapabilitiesGenerated } = await import('./editingCapabilities.gb');
    return await buildJsEditingCapabilitiesGenerated(dotNetObject, layerId, viewId);
}
