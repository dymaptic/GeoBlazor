
export async function buildDotNetOwnerAdminCapabilities(jsObject: any): Promise<any> {
    const { buildDotNetOwnerAdminCapabilitiesGenerated } = await import('./ownerAdminCapabilities.gb');
    return await buildDotNetOwnerAdminCapabilitiesGenerated(jsObject);
}

export async function buildJsOwnerAdminCapabilities(dotNetObject: any): Promise<any> {
    const { buildJsOwnerAdminCapabilitiesGenerated } = await import('./ownerAdminCapabilities.gb');
    return await buildJsOwnerAdminCapabilitiesGenerated(dotNetObject);
}
