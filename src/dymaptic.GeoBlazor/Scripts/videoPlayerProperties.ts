
export async function buildDotNetVideoPlayerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVideoPlayerPropertiesGenerated } = await import('./videoPlayerProperties.gb');
    return await buildDotNetVideoPlayerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsVideoPlayerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVideoPlayerPropertiesGenerated } = await import('./videoPlayerProperties.gb');
    return await buildJsVideoPlayerPropertiesGenerated(dotNetObject, layerId, viewId);
}
