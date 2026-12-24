
export async function buildDotNetClassBreakInfo(jsObject: any): Promise<any> {
    const { buildDotNetClassBreakInfoGenerated } = await import('./classBreakInfo.gb');
    return await buildDotNetClassBreakInfoGenerated(jsObject);
}

export async function buildJsClassBreakInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClassBreakInfoGenerated } = await import('./classBreakInfo.gb');
    return await buildJsClassBreakInfoGenerated(dotNetObject, layerId, viewId);
}
