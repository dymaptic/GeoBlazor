
export async function buildDotNetTableDefinition(jsObject: any): Promise<any> {
    const { buildDotNetTableDefinitionGenerated } = await import('./tableDefinition.gb');
    return await buildDotNetTableDefinitionGenerated(jsObject);
}

export async function buildJsTableDefinition(dotNetObject: any): Promise<any> {
    const { buildJsTableDefinitionGenerated } = await import('./tableDefinition.gb');
    return await buildJsTableDefinitionGenerated(dotNetObject);
}
