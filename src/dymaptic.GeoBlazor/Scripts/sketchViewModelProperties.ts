
export async function buildDotNetSketchViewModelProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSketchViewModelPropertiesGenerated } = await import('./sketchViewModelProperties.gb');
    return await buildDotNetSketchViewModelPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSketchViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSketchViewModelPropertiesGenerated } = await import('./sketchViewModelProperties.gb');
    return await buildJsSketchViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
