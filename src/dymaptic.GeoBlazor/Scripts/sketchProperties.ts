
export async function buildDotNetSketchProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSketchPropertiesGenerated } = await import('./sketchProperties.gb');
    return await buildDotNetSketchPropertiesGenerated(jsObject, layerId, viewId);
}

export async function buildJsSketchProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSketchPropertiesGenerated } = await import('./sketchProperties.gb');
    return await buildJsSketchPropertiesGenerated(dotNetObject, layerId, viewId);
}
