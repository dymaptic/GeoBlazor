
export async function buildDotNetKMLSublayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKMLSublayerPropertiesGenerated } = await import('./kMLSublayerProperties.gb');
    return await buildDotNetKMLSublayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsKMLSublayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKMLSublayerPropertiesGenerated } = await import('./kMLSublayerProperties.gb');
    return await buildJsKMLSublayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
