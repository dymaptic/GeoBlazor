
export async function buildDotNetGroupInputProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGroupInputPropertiesGenerated } = await import('./groupInputProperties.gb');
    return await buildDotNetGroupInputPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsGroupInputProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGroupInputPropertiesGenerated } = await import('./groupInputProperties.gb');
    return await buildJsGroupInputPropertiesGenerated(dotNetObject, layerId, viewId);
}
