
export async function buildDotNetSublayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSublayerPropertiesGenerated } = await import('./sublayerProperties.gb');
    return await buildDotNetSublayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSublayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSublayerPropertiesGenerated } = await import('./sublayerProperties.gb');
    return await buildJsSublayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
