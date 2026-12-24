
export async function buildDotNetFullscreenProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFullscreenPropertiesGenerated } = await import('./fullscreenProperties.gb');
    return await buildDotNetFullscreenPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsFullscreenProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFullscreenPropertiesGenerated } = await import('./fullscreenProperties.gb');
    return await buildJsFullscreenPropertiesGenerated(dotNetObject, layerId, viewId);
}
