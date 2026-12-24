
export async function buildDotNetHistogramColorStops(jsObject: any): Promise<any> {
    const { buildDotNetHistogramColorStopsGenerated } = await import('./histogramColorStops.gb');
    return await buildDotNetHistogramColorStopsGenerated(jsObject);
}

export async function buildJsHistogramColorStops(dotNetObject: any): Promise<any> {
    const { buildJsHistogramColorStopsGenerated } = await import('./histogramColorStops.gb');
    return await buildJsHistogramColorStopsGenerated(dotNetObject);
}
