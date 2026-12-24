
export async function buildDotNetWMSSublayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWMSSublayerPropertiesGenerated } = await import('./wMSSublayerProperties.gb');
    return await buildDotNetWMSSublayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsWMSSublayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWMSSublayerPropertiesGenerated } = await import('./wMSSublayerProperties.gb');
    return await buildJsWMSSublayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
