
export async function buildDotNetWCSCoverageDescriptionV100(jsObject: any): Promise<any> {
    const { buildDotNetWCSCoverageDescriptionV100Generated } = await import('./wCSCoverageDescriptionV100.gb');
    return await buildDotNetWCSCoverageDescriptionV100Generated(jsObject);
}

export async function buildJsWCSCoverageDescriptionV100(dotNetObject: any): Promise<any> {
    const { buildJsWCSCoverageDescriptionV100Generated } = await import('./wCSCoverageDescriptionV100.gb');
    return await buildJsWCSCoverageDescriptionV100Generated(dotNetObject);
}
