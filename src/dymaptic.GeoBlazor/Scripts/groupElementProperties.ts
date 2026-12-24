
export async function buildDotNetGroupElementProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupElementPropertiesGenerated } = await import('./groupElementProperties.gb');
    return await buildDotNetGroupElementPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupElementProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupElementPropertiesGenerated } = await import('./groupElementProperties.gb');
    return await buildJsGroupElementPropertiesGenerated(dotNetObject, layerId, viewId);
}
