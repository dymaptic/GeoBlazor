
export async function buildDotNetIDistanceMeasurement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIDistanceMeasurementGenerated } = await import('./iDistanceMeasurement.gb');
    return await buildDotNetIDistanceMeasurementGenerated(jsObject, layerId, viewId);
}

export async function buildJsIDistanceMeasurement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIDistanceMeasurementGenerated } = await import('./iDistanceMeasurement.gb');
    return await buildJsIDistanceMeasurementGenerated(dotNetObject, layerId, viewId);
}
