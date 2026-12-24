export async function buildDotNetLayerOperationCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetLayerOperationCapabilitiesGenerated } = await import('./layerOperationCapabilities.gb');
    return await buildDotNetLayerOperationCapabilitiesGenerated(jsObject);
}

export async function buildJsLayerOperationCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsLayerOperationCapabilitiesGenerated } = await import('./layerOperationCapabilities.gb');
    return await buildJsLayerOperationCapabilitiesGenerated(dotNetObject);
}
