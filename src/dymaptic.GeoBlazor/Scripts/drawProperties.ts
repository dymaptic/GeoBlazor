export async function buildDotNetDrawProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDrawPropertiesGenerated } = await import('./drawProperties.gb');
    return await buildDotNetDrawPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsDrawProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDrawPropertiesGenerated } = await import('./drawProperties.gb');
    return await buildJsDrawPropertiesGenerated(dotNetObject, layerId, viewId);
}
