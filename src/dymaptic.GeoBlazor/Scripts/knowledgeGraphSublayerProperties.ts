
export async function buildDotNetKnowledgeGraphSublayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphSublayerPropertiesGenerated } =
        await import('./knowledgeGraphSublayerProperties.gb');
    return await buildDotNetKnowledgeGraphSublayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraphSublayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphSublayerPropertiesGenerated } = await import('./knowledgeGraphSublayerProperties.gb');
    return await buildJsKnowledgeGraphSublayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
