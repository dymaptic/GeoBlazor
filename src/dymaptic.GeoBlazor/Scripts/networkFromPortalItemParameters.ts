
export async function buildDotNetNetworkFromPortalItemParameters(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetNetworkFromPortalItemParametersGenerated } =
        await import('./networkFromPortalItemParameters.gb');
    return await buildDotNetNetworkFromPortalItemParametersGenerated(jsObject, layerId, viewId);
}

export async function buildJsNetworkFromPortalItemParameters(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsNetworkFromPortalItemParametersGenerated } = await import('./networkFromPortalItemParameters.gb');
    return await buildJsNetworkFromPortalItemParametersGenerated(dotNetObject, layerId, viewId);
}
