
export async function buildDotNetSubtypeProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypePropertiesGenerated } = await import('./subtypeProperties.gb');
    return await buildDotNetSubtypePropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypePropertiesGenerated } = await import('./subtypeProperties.gb');
    return await buildJsSubtypePropertiesGenerated(dotNetObject, layerId, viewId);
}
