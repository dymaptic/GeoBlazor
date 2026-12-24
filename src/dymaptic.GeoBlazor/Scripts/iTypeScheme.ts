
export async function buildDotNetITypeScheme(jsObject: any): Promise<any> {
    const { buildDotNetITypeSchemeGenerated } = await import('./iTypeScheme.gb');
    return await buildDotNetITypeSchemeGenerated(jsObject);
}

export async function buildJsITypeScheme(dotNetObject: any): Promise<any> {
    const { buildJsITypeSchemeGenerated } = await import('./iTypeScheme.gb');
    return await buildJsITypeSchemeGenerated(dotNetObject);
}
