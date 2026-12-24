
export async function buildDotNetEditResultsObject(jsObject: any): Promise<any> {
    const { buildDotNetEditResultsObjectGenerated } = await import('./editResultsObject.gb');
    return await buildDotNetEditResultsObjectGenerated(jsObject);
}

export async function buildJsEditResultsObject(dotNetObject: any): Promise<any> {
    const { buildJsEditResultsObjectGenerated } = await import('./editResultsObject.gb');
    return await buildJsEditResultsObjectGenerated(dotNetObject);
}
