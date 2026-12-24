
export async function buildDotNetVideoPlayerViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoPlayerViewModelPropertiesGenerated } = await import('./videoPlayerViewModelProperties.gb');
    return await buildDotNetVideoPlayerViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoPlayerViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoPlayerViewModelPropertiesGenerated } = await import('./videoPlayerViewModelProperties.gb');
    return await buildJsVideoPlayerViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
