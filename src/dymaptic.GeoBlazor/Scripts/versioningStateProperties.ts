
export async function buildDotNetVersioningStateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersioningStatePropertiesGenerated } = await import('./versioningStateProperties.gb');
    return await buildDotNetVersioningStatePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersioningStateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersioningStatePropertiesGenerated } = await import('./versioningStateProperties.gb');
    return await buildJsVersioningStatePropertiesGenerated(dotNetObject, layerId, viewId);
}
