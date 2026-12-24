
export async function buildDotNetIAreaMeasurement(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetIAreaMeasurementGenerated } = await import('./iAreaMeasurement.gb');
    return await buildDotNetIAreaMeasurementGenerated(jsObject, layerId, viewId);
}

export async function buildJsIAreaMeasurement(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIAreaMeasurementGenerated } = await import('./iAreaMeasurement.gb');
    return await buildJsIAreaMeasurementGenerated(dotNetObject, layerId, viewId);
}
