
export async function buildDotNetWMTSSublayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWMTSSublayerPropertiesGenerated } = await import('./wMTSSublayerProperties.gb');
    return await buildDotNetWMTSSublayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsWMTSSublayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWMTSSublayerPropertiesGenerated } = await import('./wMTSSublayerProperties.gb');
    return await buildJsWMTSSublayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
