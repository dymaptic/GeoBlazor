
export async function buildDotNetISizeScheme(jsObject: any): Promise<any> {
    const { buildDotNetISizeSchemeGenerated } = await import('./iSizeScheme.gb');
    return await buildDotNetISizeSchemeGenerated(jsObject);
}

export async function buildJsISizeScheme(dotNetObject: any): Promise<any> {
    const { buildJsISizeSchemeGenerated } = await import('./iSizeScheme.gb');
    return await buildJsISizeSchemeGenerated(dotNetObject);
}
