
export async function buildDotNetIPointSizeAlgorithm(jsObject: any): Promise<any> {
    const { buildDotNetIPointSizeAlgorithmGenerated } = await import('./iPointSizeAlgorithm.gb');
    return await buildDotNetIPointSizeAlgorithmGenerated(jsObject);
}

export async function buildJsIPointSizeAlgorithm(dotNetObject: any): Promise<any> {
    const { buildJsIPointSizeAlgorithmGenerated } = await import('./iPointSizeAlgorithm.gb');
    return await buildJsIPointSizeAlgorithmGenerated(dotNetObject);
}
