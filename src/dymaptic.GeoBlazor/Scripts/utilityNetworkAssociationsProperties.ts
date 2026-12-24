
export async function buildDotNetUtilityNetworkAssociationsProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkAssociationsPropertiesGenerated } =
        await import('./utilityNetworkAssociationsProperties.gb');
    return await buildDotNetUtilityNetworkAssociationsPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkAssociationsProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkAssociationsPropertiesGenerated } =
        await import('./utilityNetworkAssociationsProperties.gb');
    return await buildJsUtilityNetworkAssociationsPropertiesGenerated(dotNetObject, layerId, viewId);
}
