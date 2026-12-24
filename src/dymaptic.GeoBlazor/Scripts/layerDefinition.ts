
export async function buildDotNetLayerDefinition(jsObject: any): Promise<any> {
    const { buildDotNetLayerDefinitionGenerated } = await import('./layerDefinition.gb');
    return await buildDotNetLayerDefinitionGenerated(jsObject);
}

export async function buildJsLayerDefinition(dotNetObject: any): Promise<any> {
    const { buildJsLayerDefinitionGenerated } = await import('./layerDefinition.gb');
    return await buildJsLayerDefinitionGenerated(dotNetObject);
}
