
export async function buildDotNetViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewPropertiesGenerated } = await import('./viewProperties.gb');
    return await buildDotNetViewPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewPropertiesGenerated } = await import('./viewProperties.gb');
    return await buildJsViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
