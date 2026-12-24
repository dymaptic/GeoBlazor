export async function buildJsRelationshipInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelationshipInputGenerated } = await import('./relationshipInput.gb');
    return await buildJsRelationshipInputGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetRelationshipInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelationshipInputGenerated } = await import('./relationshipInput.gb');
    return await buildDotNetRelationshipInputGenerated(jsObject, layerId, viewId);
}
