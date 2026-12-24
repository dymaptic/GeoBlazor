
export async function buildDotNetNetworkLayerInfo(jsObject: any): Promise<any> {
    const { buildDotNetNetworkLayerInfoGenerated } = await import('./networkLayerInfo.gb');
    return await buildDotNetNetworkLayerInfoGenerated(jsObject);
}

export async function buildJsNetworkLayerInfo(dotNetObject: any): Promise<any> {
    const { buildJsNetworkLayerInfoGenerated } = await import('./networkLayerInfo.gb');
    return await buildJsNetworkLayerInfoGenerated(dotNetObject);
}
