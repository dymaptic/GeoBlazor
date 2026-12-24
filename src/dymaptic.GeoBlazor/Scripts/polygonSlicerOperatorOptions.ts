
export async function buildDotNetPolygonSlicerOperatorOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonSlicerOperatorOptionsGenerated } = await import('./polygonSlicerOperatorOptions.gb');
    return await buildDotNetPolygonSlicerOperatorOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonSlicerOperatorOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonSlicerOperatorOptionsGenerated } = await import('./polygonSlicerOperatorOptions.gb');
    return await buildJsPolygonSlicerOperatorOptionsGenerated(dotNetObject, layerId, viewId);
}
