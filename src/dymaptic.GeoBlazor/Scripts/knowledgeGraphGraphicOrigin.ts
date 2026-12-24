
export async function buildDotNetKnowledgeGraphGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKnowledgeGraphGraphicOriginGenerated } = await import('./knowledgeGraphGraphicOrigin.gb');
    return await buildDotNetKnowledgeGraphGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsKnowledgeGraphGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKnowledgeGraphGraphicOriginGenerated } = await import('./knowledgeGraphGraphicOrigin.gb');
    return await buildJsKnowledgeGraphGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
