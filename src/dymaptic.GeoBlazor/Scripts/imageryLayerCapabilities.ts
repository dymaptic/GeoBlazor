
export async function buildDotNetImageryLayerCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetImageryLayerCapabilitiesGenerated } = await import('./imageryLayerCapabilities.gb');
    return await buildDotNetImageryLayerCapabilitiesGenerated(jsObject);
}

export async function buildJsImageryLayerCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsImageryLayerCapabilitiesGenerated } = await import('./imageryLayerCapabilities.gb');
    return await buildJsImageryLayerCapabilitiesGenerated(dotNetObject);
}
