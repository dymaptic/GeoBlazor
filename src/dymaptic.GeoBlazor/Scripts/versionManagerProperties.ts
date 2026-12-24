
export async function buildDotNetVersionManagerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagerPropertiesGenerated } = await import('./versionManagerProperties.gb');
    return await buildDotNetVersionManagerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManagerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagerPropertiesGenerated } = await import('./versionManagerProperties.gb');
    return await buildJsVersionManagerPropertiesGenerated(dotNetObject, layerId, viewId);
}
