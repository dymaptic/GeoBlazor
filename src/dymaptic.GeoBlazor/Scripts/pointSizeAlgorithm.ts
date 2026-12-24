
export async function buildDotNetPointSizeAlgorithm(jsObject: any): Promise<any> {
    const { buildDotNetPointSizeAlgorithmGenerated } = await import('./pointSizeAlgorithm.gb');
    return await buildDotNetPointSizeAlgorithmGenerated(jsObject);
}

export async function buildJsPointSizeAlgorithm(dotNetObject: any): Promise<any> {
    const { buildJsPointSizeAlgorithmGenerated } = await import('./pointSizeAlgorithm.gb');
    return await buildJsPointSizeAlgorithmGenerated(dotNetObject);
}
