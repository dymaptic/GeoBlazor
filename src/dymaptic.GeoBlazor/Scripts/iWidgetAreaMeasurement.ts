
export async function buildDotNetIWidgetAreaMeasurement(jsObject: any): Promise<any> {
    const { buildDotNetIWidgetAreaMeasurementGenerated } = await import('./iWidgetAreaMeasurement.gb');
    return await buildDotNetIWidgetAreaMeasurementGenerated(jsObject);
}

export async function buildJsIWidgetAreaMeasurement(dotNetObject: any): Promise<any> {
    const { buildJsIWidgetAreaMeasurementGenerated } = await import('./iWidgetAreaMeasurement.gb');
    return await buildJsIWidgetAreaMeasurementGenerated(dotNetObject);
}
