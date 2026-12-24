
export async function buildDotNetSearchSourceProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSearchSourcePropertiesGenerated } = await import('./searchSourceProperties.gb');
    return await buildDotNetSearchSourcePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSearchSourceProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchSourcePropertiesGenerated } = await import('./searchSourceProperties.gb');
    return await buildJsSearchSourcePropertiesGenerated(dotNetObject, layerId, viewId);
}
