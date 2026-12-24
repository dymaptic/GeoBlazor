
export async function buildDotNetUtilityNetworkTraceAnalysisProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkTraceAnalysisPropertiesGenerated } =
        await import('./utilityNetworkTraceAnalysisProperties.gb');
    return await buildDotNetUtilityNetworkTraceAnalysisPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkTraceAnalysisProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkTraceAnalysisPropertiesGenerated } =
        await import('./utilityNetworkTraceAnalysisProperties.gb');
    return await buildJsUtilityNetworkTraceAnalysisPropertiesGenerated(dotNetObject, layerId, viewId);
}
