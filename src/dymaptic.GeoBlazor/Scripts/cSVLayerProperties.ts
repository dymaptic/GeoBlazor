
export async function buildDotNetCSVLayerProperties(jsObject: any): Promise<any> {
    const { buildDotNetCSVLayerPropertiesGenerated } = await import('./cSVLayerProperties.gb');
    return await buildDotNetCSVLayerPropertiesGenerated(jsObject);
}

export async function buildJsCSVLayerProperties(dotNetObject: any): Promise<any> {
    const { buildJsCSVLayerPropertiesGenerated } = await import('./cSVLayerProperties.gb');
    return await buildJsCSVLayerPropertiesGenerated(dotNetObject);
}
