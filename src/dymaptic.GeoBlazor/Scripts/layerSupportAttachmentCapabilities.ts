export async function buildDotNetLayerSupportAttachmentCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetLayerSupportAttachmentCapabilitiesGenerated } =
        await import('./layerSupportAttachmentCapabilities.gb');
    return await buildDotNetLayerSupportAttachmentCapabilitiesGenerated(jsObject);
}

export async function buildJsLayerSupportAttachmentCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsLayerSupportAttachmentCapabilitiesGenerated } =
        await import('./layerSupportAttachmentCapabilities.gb');
    return await buildJsLayerSupportAttachmentCapabilitiesGenerated(dotNetObject);
}
