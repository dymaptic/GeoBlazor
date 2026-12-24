
export async function buildDotNetLocatorSearchSourceProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocatorSearchSourcePropertiesGenerated } = await import('./locatorSearchSourceProperties.gb');
    return await buildDotNetLocatorSearchSourcePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsLocatorSearchSourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocatorSearchSourcePropertiesGenerated } = await import('./locatorSearchSourceProperties.gb');
    return await buildJsLocatorSearchSourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
