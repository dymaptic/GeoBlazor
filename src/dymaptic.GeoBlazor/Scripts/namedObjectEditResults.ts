
export async function buildDotNetNamedObjectEditResults(jsObject: any): Promise<any> {
    const { buildDotNetNamedObjectEditResultsGenerated } = await import('./namedObjectEditResults.gb');
    return await buildDotNetNamedObjectEditResultsGenerated(jsObject);
}

export async function buildJsNamedObjectEditResults(dotNetObject: any): Promise<any> {
    const { buildJsNamedObjectEditResultsGenerated } = await import('./namedObjectEditResults.gb');
    return await buildJsNamedObjectEditResultsGenerated(dotNetObject);
}
