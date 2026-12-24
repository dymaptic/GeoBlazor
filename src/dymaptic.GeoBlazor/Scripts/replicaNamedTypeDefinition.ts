
export async function buildDotNetReplicaNamedTypeDefinition(jsObject: any): Promise<any> {
    const { buildDotNetReplicaNamedTypeDefinitionGenerated } = await import('./replicaNamedTypeDefinition.gb');
    return await buildDotNetReplicaNamedTypeDefinitionGenerated(jsObject);
}

export async function buildJsReplicaNamedTypeDefinition(dotNetObject: any): Promise<any> {
    const { buildJsReplicaNamedTypeDefinitionGenerated } = await import('./replicaNamedTypeDefinition.gb');
    return await buildJsReplicaNamedTypeDefinitionGenerated(dotNetObject);
}
