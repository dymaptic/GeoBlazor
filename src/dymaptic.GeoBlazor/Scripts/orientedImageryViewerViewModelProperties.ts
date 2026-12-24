
export async function buildDotNetOrientedImageryViewerViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetOrientedImageryViewerViewModelPropertiesGenerated } =
        await import('./orientedImageryViewerViewModelProperties.gb');
    return await buildDotNetOrientedImageryViewerViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsOrientedImageryViewerViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsOrientedImageryViewerViewModelPropertiesGenerated } =
        await import('./orientedImageryViewerViewModelProperties.gb');
    return await buildJsOrientedImageryViewerViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
