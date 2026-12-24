
export async function buildDotNetRelationshipRendererResult(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelationshipRendererResultGenerated } = await import('./relationshipRendererResult.gb');
    return await buildDotNetRelationshipRendererResultGenerated(jsObject, layerId, viewId);
}

export async function buildJsRelationshipRendererResult(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelationshipRendererResultGenerated } = await import('./relationshipRendererResult.gb');
    return await buildJsRelationshipRendererResultGenerated(dotNetObject, layerId, viewId);
}
