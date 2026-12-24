
export async function buildDotNetSubtypeSublayerProperties(jsObject: any): Promise<any> {
    const { buildDotNetSubtypeSublayerPropertiesGenerated } = await import('./subtypeSublayerProperties.gb');
    return await buildDotNetSubtypeSublayerPropertiesGenerated(jsObject);
}

export async function buildJsSubtypeSublayerProperties(dotNetObject: any): Promise<any> {
    const { buildJsSubtypeSublayerPropertiesGenerated } = await import('./subtypeSublayerProperties.gb');
    return await buildJsSubtypeSublayerPropertiesGenerated(dotNetObject);
}
