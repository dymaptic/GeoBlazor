
export async function buildDotNetSliceAnalysisProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSliceAnalysisPropertiesGenerated } = await import('./sliceAnalysisProperties.gb');
    return await buildDotNetSliceAnalysisPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSliceAnalysisProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSliceAnalysisPropertiesGenerated } = await import('./sliceAnalysisProperties.gb');
    return await buildJsSliceAnalysisPropertiesGenerated(dotNetObject, layerId, viewId);
}
