
export async function buildDotNetOrientedImageryViewerProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryViewerPropertiesGenerated } =
        await import('./orientedImageryViewerProperties.gb');
    return await buildDotNetOrientedImageryViewerPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryViewerProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryViewerPropertiesGenerated } = await import('./orientedImageryViewerProperties.gb');
    return await buildJsOrientedImageryViewerPropertiesGenerated(dotNetObject, layerId, viewId);
}
