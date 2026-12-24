
export async function buildDotNetKnowledgeGraph(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphGenerated } = await import('./knowledgeGraph.gb');
    return await buildDotNetKnowledgeGraphGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraph(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphGenerated } = await import('./knowledgeGraph.gb');
    return await buildJsKnowledgeGraphGenerated(dotNetObject, layerId, viewId);
}
