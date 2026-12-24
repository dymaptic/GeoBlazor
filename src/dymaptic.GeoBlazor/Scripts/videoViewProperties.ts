
export async function buildDotNetVideoViewProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoViewPropertiesGenerated } = await import('./videoViewProperties.gb');
    return await buildDotNetVideoViewPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoViewProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoViewPropertiesGenerated } = await import('./videoViewProperties.gb');
    return await buildJsVideoViewPropertiesGenerated(dotNetObject, layerId, viewId);
}
