
export async function buildDotNetTimeSliderStops(jsObject: any): Promise<any> {
    const { buildDotNetTimeSliderStopsGenerated } = await import('./timeSliderStops.gb');
    return await buildDotNetTimeSliderStopsGenerated(jsObject);
}

export async function buildJsTimeSliderStops(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeSliderStopsGenerated } = await import('./timeSliderStops.gb');
    return await buildJsTimeSliderStopsGenerated(dotNetObject, layerId, viewId);
}
