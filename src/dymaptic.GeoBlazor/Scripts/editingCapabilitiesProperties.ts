
export async function buildDotNetEditingCapabilitiesProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditingCapabilitiesPropertiesGenerated } = await import('./editingCapabilitiesProperties.gb');
    return await buildDotNetEditingCapabilitiesPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsEditingCapabilitiesProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsEditingCapabilitiesPropertiesGenerated } = await import('./editingCapabilitiesProperties.gb');
    return await buildJsEditingCapabilitiesPropertiesGenerated(dotNetObject, layerId, viewId);
}
