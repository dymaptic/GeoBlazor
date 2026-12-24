
export async function buildDotNetAnnotationFeatureGraphicOrigin(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnnotationFeatureGraphicOriginGenerated } = await import('./annotationFeatureGraphicOrigin.gb');
    return await buildDotNetAnnotationFeatureGraphicOriginGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnnotationFeatureGraphicOrigin(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnnotationFeatureGraphicOriginGenerated } = await import('./annotationFeatureGraphicOrigin.gb');
    return await buildJsAnnotationFeatureGraphicOriginGenerated(dotNetObject, layerId, viewId);
}
