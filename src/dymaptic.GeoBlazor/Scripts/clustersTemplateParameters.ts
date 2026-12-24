
export async function buildDotNetClustersTemplateParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetClustersTemplateParametersGenerated } = await import('./clustersTemplateParameters.gb');
    return await buildDotNetClustersTemplateParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsClustersTemplateParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsClustersTemplateParametersGenerated } = await import('./clustersTemplateParameters.gb');
    return await buildJsClustersTemplateParametersGenerated(dotNetObject, layerId, viewId);
}
