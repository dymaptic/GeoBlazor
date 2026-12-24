
export async function buildDotNetIWCSCoverageInfoCoverageDescription(jsObject: any): Promise<any> {
    const { buildDotNetIWCSCoverageInfoCoverageDescriptionGenerated } =
        await import('./iWCSCoverageInfoCoverageDescription.gb');
    return await buildDotNetIWCSCoverageInfoCoverageDescriptionGenerated(jsObject);
}

export async function buildJsIWCSCoverageInfoCoverageDescription(dotNetObject: any): Promise<any> {
    const { buildJsIWCSCoverageInfoCoverageDescriptionGenerated } =
        await import('./iWCSCoverageInfoCoverageDescription.gb');
    return await buildJsIWCSCoverageInfoCoverageDescriptionGenerated(dotNetObject);
}
