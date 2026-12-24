
export async function buildDotNetIRelationshipScheme(jsObject: any): Promise<any> {
    const { buildDotNetIRelationshipSchemeGenerated } = await import('./iRelationshipScheme.gb');
    return await buildDotNetIRelationshipSchemeGenerated(jsObject);
}

export async function buildJsIRelationshipScheme(dotNetObject: any): Promise<any> {
    const { buildJsIRelationshipSchemeGenerated } = await import('./iRelationshipScheme.gb');
    return await buildJsIRelationshipSchemeGenerated(dotNetObject);
}
