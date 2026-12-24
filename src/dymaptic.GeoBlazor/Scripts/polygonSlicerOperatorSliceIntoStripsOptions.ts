
export async function buildDotNetPolygonSlicerOperatorSliceIntoStripsOptions(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetPolygonSlicerOperatorSliceIntoStripsOptionsGenerated } = await import('./polygonSlicerOperatorSliceIntoStripsOptions.gb');
    return await buildDotNetPolygonSlicerOperatorSliceIntoStripsOptionsGenerated(jsObject, layerId, viewId);
}

export async function buildJsPolygonSlicerOperatorSliceIntoStripsOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPolygonSlicerOperatorSliceIntoStripsOptionsGenerated } = await import('./polygonSlicerOperatorSliceIntoStripsOptions.gb');
    return await buildJsPolygonSlicerOperatorSliceIntoStripsOptionsGenerated(dotNetObject, layerId, viewId);
}
