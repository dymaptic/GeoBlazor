
export async function buildDotNetPolygonSlicerOperatorRecursiveSliceEqualAreaOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonSlicerOperatorRecursiveSliceEqualAreaOptionsGenerated } = await import('./polygonSlicerOperatorRecursiveSliceEqualAreaOptions.gb');
    return await buildDotNetPolygonSlicerOperatorRecursiveSliceEqualAreaOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonSlicerOperatorRecursiveSliceEqualAreaOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonSlicerOperatorRecursiveSliceEqualAreaOptionsGenerated } = await import('./polygonSlicerOperatorRecursiveSliceEqualAreaOptions.gb');
    return await buildJsPolygonSlicerOperatorRecursiveSliceEqualAreaOptionsGenerated(dotNetObject, layerId, viewId);
}
