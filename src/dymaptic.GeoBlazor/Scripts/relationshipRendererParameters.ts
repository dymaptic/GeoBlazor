
export async function buildDotNetRelationshipRendererParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelationshipRendererParametersGenerated } = await import('./relationshipRendererParameters.gb');
    return await buildDotNetRelationshipRendererParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsRelationshipRendererParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelationshipRendererParametersGenerated } = await import('./relationshipRendererParameters.gb');
    return await buildJsRelationshipRendererParametersGenerated(dotNetObject, layerId, viewId);
}
