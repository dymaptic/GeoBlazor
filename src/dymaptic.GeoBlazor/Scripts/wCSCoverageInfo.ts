
export async function buildDotNetWCSCoverageInfo(jsObject: any, viewId: string | null): Promise<any> {
    const { buildDotNetWCSCoverageInfoGenerated } = await import('./wCSCoverageInfo.gb');
    return await buildDotNetWCSCoverageInfoGenerated(jsObject, viewId);
}

export async function buildJsWCSCoverageInfo(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsWCSCoverageInfoGenerated } = await import('./wCSCoverageInfo.gb');
    return await buildJsWCSCoverageInfoGenerated(dotNetObject, viewId);
}
