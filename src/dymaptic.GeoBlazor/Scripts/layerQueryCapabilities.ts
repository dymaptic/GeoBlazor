
export async function buildDotNetLayerQueryCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetLayerQueryCapabilitiesGenerated } = await import('./layerQueryCapabilities.gb');
    return await buildDotNetLayerQueryCapabilitiesGenerated(jsObject);
}

export async function buildJsLayerQueryCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsLayerQueryCapabilitiesGenerated } = await import('./layerQueryCapabilities.gb');
    return await buildJsLayerQueryCapabilitiesGenerated(dotNetObject);
}
